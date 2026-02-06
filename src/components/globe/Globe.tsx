"use client";

import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import * as d3 from "d3";
import { feature } from "topojson-client";
import { useCommandCenter } from "@/contexts/CommandCenterContext";
import { useAuth } from "@/contexts/AuthContext";

// --- Constants ---
const GLOBE_RADIUS = 5;
const MAP_WIDTH = 2048;
const MAP_HEIGHT = 1024;

// --- Helper: Lat/Lon to Vector3 ---
function latLonToVector3(lat: number, lon: number, radius: number) {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);
    const x = -(radius * Math.sin(phi) * Math.cos(theta));
    const z = (radius * Math.sin(phi) * Math.sin(theta));
    const y = radius * Math.cos(phi);
    return new THREE.Vector3(x, y, z);
}

// --- Component: 3D Vector Boundaries ---
const BoundaryLines = ({ geoData }: { geoData: any }) => {
    const lines = useMemo(() => {
        if (!geoData) return [];
        const result: THREE.Vector3[][] = [];
        geoData.features.forEach((feature: any) => {
            const geometry = feature.geometry;
            const drawPoly = (ring: any) => {
                const points = ring.map((c: [number, number]) => latLonToVector3(c[1], c[0], GLOBE_RADIUS + 0.01));
                result.push(points);
            };
            if (geometry.type === "Polygon") {
                geometry.coordinates.forEach(drawPoly);
            } else if (geometry.type === "MultiPolygon") {
                geometry.coordinates.forEach((p: any) => p.forEach(drawPoly));
            }
        });
        return result;
    }, [geoData]);

    return (
        <group>
            {lines.map((points, i) => (
                <line key={i}>
                    <bufferGeometry attach="geometry" onUpdate={s => s.setFromPoints(points)} />
                    <lineBasicMaterial attach="material" color="#ffffff" transparent opacity={1} />
                </line>
            ))}
        </group>
    );
};

// --- Component: The 3D Globe ---
const Globe = () => {
    const { selectedCountry, setSelectedCountry, countries } = useCommandCenter();
    const { user } = useAuth();
    const [geoData, setGeoData] = useState<any>(null);

    // Load Topology
    useEffect(() => {
        fetch("/data/countries.json")
            .then(res => res.json())
            .then(topology => {
                setGeoData(feature(topology, topology.objects.countries));
            });
    }, []);

    // Define filteredCountries FIRST to avoid hoisting/initialization errors
    const filteredCountries = useMemo(() => {
        if (!user || user.role === "ADMIN" || user.role === "MANAGER") {
            return countries;
        }
        if (user.countryId) {
            return countries.filter(c => c.id === user.countryId);
        }
        return countries;
    }, [countries, user]);

    // Generate Texture (For Land/Sea fill)
    const texture = useMemo(() => {
        if (!geoData) return null;
        const canvas = document.createElement("canvas");
        canvas.width = MAP_WIDTH;
        canvas.height = MAP_HEIGHT;
        const ctx = canvas.getContext("2d");
        if (!ctx) return null;

        const projection = d3.geoEquirectangular()
            .translate([MAP_WIDTH / 2, MAP_HEIGHT / 2])
            .scale(MAP_WIDTH / (2 * Math.PI));
        const path = d3.geoPath(projection, ctx);

        ctx.fillStyle = "#0f172a";
        ctx.fillRect(0, 0, MAP_WIDTH, MAP_HEIGHT);

        geoData.features.forEach((f: any) => {
            const countryName = f.properties.name;
            const isActive = filteredCountries.find(
                (c) => c.name === countryName || c.id === f.id
            );

            ctx.beginPath();
            path(f);

            if (isActive) {
                ctx.fillStyle = "#334155";
                ctx.fill();
                ctx.strokeStyle = "#3b82f6";
                ctx.lineWidth = 2;
                ctx.stroke();
            } else {
                ctx.fillStyle = "#1e293b";
                ctx.fill();
            }
        });

        const tex = new THREE.CanvasTexture(canvas);
        tex.needsUpdate = true;
        return tex;
    }, [geoData, filteredCountries]);

    return (
        <>
            <ambientLight intensity={1.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} />

            <mesh onClick={() => (user?.role === "ADMIN" || user?.role === "MANAGER") && setSelectedCountry(null)}>
                <sphereGeometry args={[GLOBE_RADIUS, 64, 64]} />
                <meshStandardMaterial
                    map={texture}
                    roughness={0.9}
                    metalness={0.1}
                />
            </mesh>

            {geoData && <BoundaryLines geoData={geoData} />}

            {filteredCountries.map((c) => {
                const pos = latLonToVector3(c.coordinates[0], c.coordinates[1], GLOBE_RADIUS + 0.05);
                const isSelected = selectedCountry?.id === c.id;

                return (
                    <group key={c.id} position={pos}>
                        <mesh
                            onClick={(e) => {
                                e.stopPropagation();
                                setSelectedCountry(c);
                            }}
                            onPointerOver={() => { document.body.style.cursor = 'pointer'; }}
                            onPointerOut={() => { document.body.style.cursor = 'default'; }}
                        >
                            <sphereGeometry args={[0.3, 16, 16]} />
                            <meshBasicMaterial
                                color={isSelected ? "#fbbf24" : "#3b82f6"}
                                transparent
                                opacity={isSelected ? 0.8 : 0.3}
                            />
                        </mesh>
                        {isSelected && (
                            <pointLight distance={4} intensity={4} color="#fbbf24" />
                        )}
                    </group>
                );
            })}
        </>
    );
};

export default Globe;
