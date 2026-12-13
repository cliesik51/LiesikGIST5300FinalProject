var Main;

// Import modules from the ArcGIS API
import Map from "https://js.arcgis.com/5.1/@arcgis/core/Map.js";
import MapView from "https://js.arcgis.com/5.1/@arcgis/core/views/MapView.js";
import FeatureLayer from "https://js.arcgis.com/5.1/@arcgis/core/layers/FeatureLayer.js";

// Create new 2D map with hybrid imagery basemap
Main = (function () {
    const map = new Map({
        basemap: "hybrid"
    });

    // Create map view centered in Laramie County, Wyoming
    const view = new MapView({
        container: "map",
        map: map,
        center: [-104.67750, 41.30315],
        zoom: 10
    });

    // Add feature layers to the map via RestURLs 
    // (Note: Symbology won't have to be set, the script will use the service's published symbology)
    const initMap = function () {
        const countyBoundary = new FeatureLayer({
            url: "https://maps.laramiecounty.com/arcgis/rest/services/TEST/CountyBoundary/MapServer/0",
            title: "County Boundary"
        });

        const citiesAndTowns = new FeatureLayer({
            url: "https://maps.laramiecounty.com/arcgis/rest/services/TEST/IncorporatedAreas/MapServer/0",
            title: "Cities and Towns"
        });

        const parks = new FeatureLayer({
            url: "https://maps.laramiecounty.com/arcgis/rest/services/TEST/ParkBoundaries/MapServer/0",
            title: "Park Boundaries"
        });

        const curtGowdyTrails = new FeatureLayer({
            url: "https://maps.laramiecounty.com/arcgis/rest/services/TEST/CurtGowdyTrails/MapServer/0",
            title: "Curt Gowdy Trails"
        });

        const greenway = new FeatureLayer({
            url: "https://maps.laramiecounty.com/arcgis/rest/services/TEST/CheyenneGreenway/MapServer/0",
            title: "Cheyenne Greenway"
        });

        const activities = new FeatureLayer({
            url: "https://maps.laramiecounty.com/arcgis/rest/services/TEST/Activities/MapServer/0",
            title: "Recreation Activities"
        });

        // Add layers to map. The first layer added will be drawn at the bottom of the map. The next layer added to the list will stack on top.
        map.add(countyBoundary);
        map.add(citiesAndTowns);
        map.add(parks);
        map.add(curtGowdyTrails);
        map.add(greenway);
        map.add(activities);
    };

    initMap();
    
})();
