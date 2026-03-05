(function () {
    'use strict';

    var api = window.SubwayBuilderAPI;
    if (!api) {
        console.error('[danStations] API not available');
        return;
    }

    // Times in Minutes
    // Catchment is how much time pops will walk to get to a station
    const base_catchment = 15;
    const terminus_catchment = 20;
    const car_catchment = 10;
    const bus_catchment = 10;
    // Walk Radius is how long pops will walk to transfer from a station
    const car_walk_radius = 5;
    const bus_walk_radius = 5;
    // Dwell is how long trains will wait. IRL for the LIRR they wait around 10 min at each terminus.
    const commuter_terminus_dwell = 10;
    
    // Speeds in m/s
    // ft/s -> m/s is * 0.3048
    // mph -> m/s is / 2.237
    const walkSpeed = 4.41*0.3048;
    const driveSpeed = 10/2.237;
    const busSpeed = 45/2.237;

    api.stations.registerStationType ({
        id: "park-and-run",
        name: "Park and Ride Station",
        description: "Approximation of a station with a park and ride",
        catchmentOverride: (car_catchment-5)*60,
        transferRadiusOverride: walkSpeed*(car_walk_radius*60)/driveSpeed,
        walkSpeedOverride: driveSpeed,
        icon:"CarFront",
        color:"#FF0000"
    })

    api.stations.registerStationType ({
        id: "bus",
        name: "Bus-Supplemented Station",
        description: "Approximation of a station with good local bus connections",
        catchmentOverride: (bus_catchment-5)*60,
        transferRadiusOverride: walkSpeed*(bus_walk_radius*60)/busSpeed,
        walkSpeedOverride: busSpeed,
        icon:"BusFront",
        color:"#0000FF"
    })

    api.stations.registerStationType ({
        id: "terminal-commuter",
        name: "Major Terminus (Commuter Rail)",
        description: "Penn Station is a good example of this IRL. Bigger transfer radius but more dwell time.",
        transferRadiusMultiplier: 1.5,
        catchmentOverride: terminus_catchment*60,
        walkSpeedOverride: walkSpeed,
        dwellTime: commuter_terminus_dwell*60,
        icon:"TrainFront",
        color:"#FFFF00"
    })

    api.stations.registerStationType ({
        id: "terminal-metro",
        name: "Major Terminus (Metro)",
        description: "This represents transfers from a major commuter rail terminus to the metro, like in Penn Station.",
        catchmentOverride: terminus_catchment*60,
        transferRadiusMultiplier: 1.5,
        walkSpeedOverride: walkSpeed,
        icon:"TrainFrontTunnel",
        color:"#00FFFF"
    })

    window.SubwayBuilderAPI.stations.modifyStationType('standard', {
        walkSpeedOverride: walkSpeed,
        catchmentOverride: base_catchment,
        color:"#FF00FF",
        icon:"TrainTrack"
    });

    api.ui.showNotification('Stations loaded!', 'success');
    console.log('[danStations] Loaded');
})();