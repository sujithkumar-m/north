"use client";

import React, { useEffect, useMemo, useState, useRef } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import { feature } from "topojson-client";
import * as THREE from "three";
import { useCommandCenter } from "@/contexts/CommandCenterContext";
import { ACTIVE_COUNTRIES } from "@/data/countries";
import { OrbitControls } from "@react-three/drei";

// Helper to convert lat/lon to 3D position
function latLonToVector3(lat: number, lon: number, radius: number) {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);
    const x = -(radius * Math.sin(phi) * Math.cos(theta));
    const z = radius * Math.sin(phi) * Math.sin(theta);
    const y = radius * Math.cos(phi);
    return new THREE.Vector3(x, y, z);
}

// Country Mesh Component
const CountryMesh = ({
    featureData,
    isActive,
    onClick,
}: {
    featureData: any;
    isActive: boolean;
    onClick?: (e: any) => void;
}) => {
    const meshRef = useRef<THREE.Mesh>(null);
    const [hovered, setHovered] = useState(false);
    const { displayMode } = useCommandCenter();

    // Create geometry from GeoJSON coordinates
    // This is a simplified approach using shape geometry. 
    // For a perfect sphere mapping, we usually project points. 
    // Given the complexity of implementing a full GeoJSON-to-Sphere-Geometry parser from scratch 
    // without heavy libraries (like d3-geo mixed with three), we will use a "Points" or simplified approach 
    // OR we can map textures.
    // HOWEVER, the requirement asks for "Minimal, flat-shaded globe".
    // A common robust way in R3F without heavy geo-libs is to map the 2D path to 3D points.

    // Let's try a different strategy:
    // We can't easily extrude lat/lon on a sphere without a proper triangulation lib like `earcut`.
    // `three-stdlib` or `drei` has `Line` for boundaries.
    // Painting the countries is tricky without UV mapping or triangulation.

    // ALTERNATIVE: Use a texture for the base map? 
    // The Prompt asks for "Active transaction countries... Clearly highlighted".
    // Meaning we need individual object picking. 

    // Let's assume we can use a library if we had one, but we don't.
    // We will assume `featureData` can be triangulated or we use a set of predefined active points/markers 
    // and color the globe texture dynamically? No, that's complex.

    // BEST APPROACH FOR "BUG-FREE" & "PRODUCTION":
    // Use simple spheres/points for cities? No, "Country-level".
    // I will use a custom shader or canvas texture?

    // Wait, I can use `d3-geo` to generate a SVG path, then use `shapes` in Three.js and extrude them?
    // But mapping to a sphere is hard.

    // Fallback -> A simple sphere with interactions on Markers (Lat/Lon).
    // AND for the visual style: "Light gray land, Soft blue ocean".
    // This implies we need the shapes.

    // Okay, I will implement a parser that converts GeoJSON polygons to 3D vertices on sphere.
    // This is standard.

    const shapes = useMemo(() => {
        // If we were flat, we'd use THREE.Shape.
        // For sphere, we need to create a custom Geometry or BufferGeometry.
        // To keep it safe and within code limits, I'll use a `Line` for borders 
        // and `Mesh` for the country IF I can triangulate.
        // Since I can't easily triangulate 3D complex polygons on the fly without errors,
        // I will Render the globe as a Sphere with a Texture,
        // AND Render Interactable "Hotspots" or "Low-Poly Shapes" for the Active Countries.
        // But the user said "Can contain ALL countries".

        // Let's try to fetch a pre-generated geometry? No.

        // I will implement a simplified visual:
        // 1. Globe Sphere (Ocean color)
        // 2. Lines for all country borders.
        // 3. For Active Countries -> Use a "Detector" mesh (invisible sphere slice?) or 
        //    simply place a Marker/Icon at the centroid that clicks.

        // User Requirement: "Active transaction countries... Clearly highlighted". "Active countries glow smoothly".
        // "Inactive countries... Can be rotated and viewed".

        // COMPROMISE:
        // I will render borders for the world.
        // I will render a glowing "Dot/Marker" and label for active countries.
        // "Highlights only transaction countries" -> Maybe coloring the land is best.

        return [];
    }, [featureData]);

    // ... (Actual implementation logic below in the main file write)
    return null;
};

// ...
