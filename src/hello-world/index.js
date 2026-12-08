// https://cdn.jsdelivr.net/npm/fastnoise-lite@1.1.1/FastNoiseLite.js
// MIT License
//
// Copyright(c) 2023 Jordan Peck (jordan.me2@gmail.com)
// Copyright(c) 2023 Contributors
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files(the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and / or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following condition :
//
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.
//
// .'',;:cldxkO00KKXXNNWWWNNXKOkxdollcc::::::;:::ccllloooolllllllllooollc:,'...        ...........',;cldxkO000Okxdlc::;;;,,;;;::cclllllll
// ..',;:ldxO0KXXNNNNNNNNXXK0kxdolcc::::::;;;,,,,,,;;;;;;;;;;:::cclllllc:;'....       ...........',;:ldxO0KXXXK0Okxdolc::;;;;::cllodddddo
// ...',:loxO0KXNNNNNXXKK0Okxdolc::;::::::::;;;,,'''''.....''',;:clllllc:;,'............''''''''',;:loxO0KXNNNNNXK0Okxdollccccllodxxxxxxd
// ....';:ldkO0KXXXKK00Okxdolcc:;;;;;::cclllcc:;;,''..... ....',;clooddolcc:;;;;,,;;;;;::::;;;;;;:cloxk0KXNWWWWWWNXKK0Okxddoooddxxkkkkkxx
// .....';:ldxkOOOOOkxxdolcc:;;;,,,;;:cllooooolcc:;'...      ..,:codxkkkxddooollloooooooollcc:::::clodkO0KXNWWWWWWNNXK00Okxxxxxxxxkkkkxxx
// . ....';:cloddddo___________,,,,;;:clooddddoolc:,...      ..,:ldx__00OOOkkk___kkkkkkxxdollc::::cclodkO0KXXNNNNNNXXK0OOkxxxxxxxxxxxxddd
// .......',;:cccc:|           |,,,;;:cclooddddoll:;'..     ..';cox|  \KKK000|   |KK00OOkxdocc___;::clldxxkO0KKKKK00Okkxdddddddddddddddoo
// .......'',,,,,''|   ________|',,;;::cclloooooolc:;'......___:ldk|   \KK000|   |XKKK0Okxolc|   |;;::cclodxxkkkkxxdoolllcclllooodddooooo
// ''......''''....|   |  ....'',,,,;;;::cclloooollc:;,''.'|   |oxk|    \OOO0|   |KKK00Oxdoll|___|;;;;;::ccllllllcc::;;,,;;;:cclloooooooo
// ;;,''.......... |   |_____',,;;;____:___cllo________.___|   |___|     \xkk|   |KK_______ool___:::;________;;;_______...'',;;:ccclllloo
// c:;,''......... |         |:::/     '   |lo/        |           |      \dx|   |0/       \d|   |cc/        |'/       \......',,;;:ccllo
// ol:;,'..........|    _____|ll/    __    |o/   ______|____    ___|   |   \o|   |/   ___   \|   |o/   ______|/   ___   \ .......'',;:clo
// dlc;,...........|   |::clooo|    /  |   |x\___   \KXKKK0|   |dol|   |\   \|   |   |   |   |   |d\___   \..|   |  /   /       ....',:cl
// xoc;'...  .....'|   |llodddd|    \__|   |_____\   \KKK0O|   |lc:|   |'\       |   |___|   |   |_____\   \.|   |_/___/...      ...',;:c
// dlc;'... ....',;|   |oddddddo\          |          |Okkx|   |::;|   |..\      |\         /|   |          | \         |...    ....',;:c
// ol:,'.......',:c|___|xxxddollc\_____,___|_________/ddoll|___|,,,|___|...\_____|:\ ______/l|___|_________/...\________|'........',;::cc
// c:;'.......';:codxxkkkkxxolc::;::clodxkOO0OOkkxdollc::;;,,''''',,,,''''''''''',,'''''',;:loxkkOOkxol:;,'''',,;:ccllcc:;,'''''',;::ccll
// ;,'.......',:codxkOO0OOkxdlc:;,,;;:cldxxkkxxdolc:;;,,''.....'',;;:::;;,,,'''''........,;cldkO0KK0Okdoc::;;::cloodddoolc:;;;;;::ccllooo
// .........',;:lodxOO0000Okdoc:,,',,;:clloddoolc:;,''.......'',;:clooollc:;;,,''.......',:ldkOKXNNXX0Oxdolllloddxxxxxxdolccccccllooodddd
// .    .....';:cldxkO0000Okxol:;,''',,;::cccc:;,,'.......'',;:cldxxkkxxdolc:;;,'.......';coxOKXNWWWNXKOkxddddxxkkkkkkxdoollllooddxxxxkkk
//       ....',;:codxkO000OOxdoc:;,''',,,;;;;,''.......',,;:clodkO00000Okxolc::;,,''..',;:ldxOKXNWWWNNK0OkkkkkkkkkkkxxddooooodxxkOOOOO000
//       ....',;;clodxkkOOOkkdolc:;,,,,,,,,'..........,;:clodxkO0KKXKK0Okxdolcc::;;,,,;;:codkO0XXNNNNXKK0OOOOOkkkkxxdoollloodxkO0KKKXXXXX
//
// VERSION: 1.1.0
// https://github.com/Auburn/FastNoiseLite
// https://www.npmjs.com/package/fastnoise-lite
//
// Ported to JavaScript by snowfoxsh (Patrick U):
// Discord: dev_storm (preferred) | Email: storm1surge@gmail.com | GitHub: snowfoxsh (https://github.com/snowfoxsh)
//

/**
 * @description FastNoise Lite is an extremely portable open source noise generation library with a large selection of noise algorithms
 * @author Jordan Peck, snowfoxsh
 * @version 1.1.0
 * @copyright Copyright(c) 2023 Jordan Peck, Contributors
 * @license MIT
 * @git https://github.com/Auburn/FastNoiseLite
 * @npm https://www.npmjs.com/package/fastnoise-lite
 * @example
// Import from npm (if you used npm)

import FastNoiseLite from "fastnoise-lite";

// Create and configure FastNoiseLite object

let noise = new FastNoiseLite();
noise.SetNoiseType(FastNoiseLite.NoiseType.OpenSimplex2);

// Gather noise data
let noiseData = [];

for (let x = 0; x < 128; x++) {
    noiseData[x] = [];

    for (let y = 0; y < 128; y++) {        
        noiseData[x][y] = noise.GetNoise(x,y);
    }
}

// Do something with this data...
 */
class FastNoiseLite {
    /**
     * @static
     * @enum {string}
     * @type {Readonly<{Cellular: string, OpenSimplex2: string, Value: string, ValueCubic: string, Perlin: string, OpenSimplex2S: string}>}
     */
    static NoiseType = Object.freeze({
        OpenSimplex2: "OpenSimplex2",
        OpenSimplex2S: "OpenSimplex2S",
        Cellular: "Cellular",
        Perlin: "Perlin",
        ValueCubic: "ValueCubic",
        Value: "Value",
    });

    /**
     * @static
     * @enum {string}
     * @type {Readonly<{ImproveXYPlanes: string, ImproveXZPlanes: string, None: string}>}
     */
    static RotationType3D = Object.freeze({
        None: "None",
        ImproveXYPlanes: "ImproveXYPlanes",
        ImproveXZPlanes: "ImproveXZPlanes",
    });

    /**
     * @static
     * @enum {string}
     * @type {Readonly<{FBm: string, DomainWarpIndependent: string, PingPong: string, None: string, Ridged: string, DomainWarpProgressive: string}>}
     */
    static FractalType = Object.freeze({
        None: "None",
        FBm: "FBm",
        Ridged: "Ridged",
        PingPong: "PingPong",
        DomainWarpProgressive: "DomainWarpProgressive",
        DomainWarpIndependent: "DomainWarpIndependent",
    });

    /**
     * @static
     * @enum {string}
     * @type {Readonly<{EuclideanSq: string, Euclidean: string, Hybrid: string, Manhattan: string}>}
     */
    static CellularDistanceFunction = Object.freeze({
        Euclidean: "Euclidean",
        EuclideanSq: "EuclideanSq",
        Manhattan: "Manhattan",
        Hybrid: "Hybrid",
    });

    /**
     * @static
     * @enum {string}
     * @type {Readonly<{Distance2Sub: string, Distance2Mul: string, Distance2Add: string, Distance2Div: string, CellValue: string, Distance: string, Distance2: string}>}
     */
    static CellularReturnType = Object.freeze({
        CellValue: "CellValue",
        Distance: "Distance",
        Distance2: "Distance2",
        Distance2Add: "Distance2Add",
        Distance2Sub: "Distance2Sub",
        Distance2Mul: "Distance2Mul",
        Distance2Div: "Distance2Div",
    });

    /**
     * @static
     * @enum {string}
     * @type {Readonly<{BasicGrid: string, OpenSimplex2Reduced: string, OpenSimplex2: string}>}
     */
    static DomainWarpType = Object.freeze({
        OpenSimplex2: "OpenSimplex2",
        OpenSimplex2Reduced: "OpenSimplex2Reduced",
        BasicGrid: "BasicGrid",
    });

    /**
     * @static
     * @enum {string}
     * @type {Readonly<{ImproveXYPlanes: string, ImproveXZPlanes: string, None: string, DefaultOpenSimplex2: string}>}
     */
    static TransformType3D = Object.freeze({
        None: "None",
        ImproveXYPlanes: "ImproveXYPlanes",
        ImproveXZPlanes: "ImproveXZPlanes",
        DefaultOpenSimplex2: "DefaultOpenSimplex2",
    });

    /* Private */
    _Seed = 1337;
    _Frequency = 0.01;
    _NoiseType = FastNoiseLite.NoiseType.OpenSimplex2;
    _RotationType3D = FastNoiseLite.RotationType3D.None;
    _TransformType3D = FastNoiseLite.TransformType3D.DefaultOpenSimplex2;
    _DomainWarpAmp = 1.0;

    _FractalType = FastNoiseLite.FractalType.None;
    _Octaves = 3;
    _Lacunarity = 2.0;
    _Gain = 0.5;
    _WeightedStrength = 0.0;
    _PingPongStrength = 2.0;

    _FractalBounding = 1 / 1.75;

    _CellularDistanceFunction = FastNoiseLite.CellularDistanceFunction.EuclideanSq;
    _CellularReturnType = FastNoiseLite.CellularReturnType.Distance;
    _CellularJitterModifier = 1.0;

    _DomainWarpType = FastNoiseLite.DomainWarpType.OpenSimplex2;
    _WarpTransformType3D = FastNoiseLite.TransformType3D.DefaultOpenSimplex2;

    /**
     * @description Create new FastNoiseLite object with optional seed
     * @param {number} [seed]
     * @constructor
     */
    constructor(seed) {
        if (seed !== undefined) {
            this._Seed = seed;
        }
    }

    /**
     * @description Sets seed used for all noise types
     * @remarks Default: 1337
     * @default 1337
     * @param {number} seed
     */
    SetSeed(seed) {
        this._Seed = seed;
    }

    /**
     * @description Sets frequency for all noise types
     * @remarks Default: 0.01
     * @default 0.01
     * @param {number} frequency
     */
    SetFrequency(frequency) {
        this._Frequency = frequency;
    }

    /**
     * @description Sets noise algorithm used for GetNoise(...)
     * @remarks Default: OpenSimplex2
     * @default FastNoiseLite.NoiseType.OpenSimplex2
     * @param {FastNoiseLite.NoiseType} noiseType
     */
    SetNoiseType(noiseType) {
        this._NoiseType = noiseType;
        this._UpdateTransformType3D();
    }

    /**
     * @description Sets domain rotation type for 3D Noise and 3D DomainWarp.
     * @description Can aid in reducing directional artifacts when sampling a 2D plane in 3D
     * @remarks Default: None
     * @default FastNoiseLite.RotationType3D.None
     * @param {FastNoiseLite.RotationType3D} rotationType3D
     */
    SetRotationType3D(rotationType3D) {
        this._RotationType3D = rotationType3D;
        this._UpdateTransformType3D();
        this._UpdateWarpTransformType3D();
    }

    /**
     * @description Sets method for combining octaves in all fractal noise types
     * @remarks Default: None
     * @default FastNoiseLite.FractalType.None
     * @param {FastNoiseLite.FractalType} fractalType
     */
    SetFractalType(fractalType) {
        this._FractalType = fractalType;
    }

    /**
     * @description Sets octave count for all fractal noise types
     * @remarks Default: 3
     * @default 3
     * @param {number} octaves
     */
    SetFractalOctaves(octaves) {
        this._Octaves = octaves;
        this._CalculateFractalBounding();
    }

    /**
     * @description Sets octave lacunarity for all fractal noise types
     * @remarks Default: 2.0
     * @default 2.0
     * @param {number} lacunarity
     */
    SetFractalLacunarity(lacunarity) {
        this._Lacunarity = lacunarity;
    }

    /**
     * @description Sets octave gain for all fractal noise types
     * @remarks Default: 0.5
     * @default 0.5
     * @param {number} gain
     */
    SetFractalGain(gain) {
        this._Gain = gain;
        this._CalculateFractalBounding();
    }

    /**
     * @description Sets octave weighting for all none DomainWarp fratal types
     * @remarks Default: 0.0 | Keep between 0...1 to maintain -1...1 output bounding
     * @default 0.5
     * @param {number} weightedStrength
     */
    SetFractalWeightedStrength(weightedStrength) {
        this._WeightedStrength = weightedStrength;
    }

    /**
     * @description Sets strength of the fractal ping pong effect
     * @remarks Default: 2.0
     * @default 2.0
     * @param {number} pingPongStrength
     */
    SetFractalPingPongStrength(pingPongStrength) {
        this._PingPongStrength = pingPongStrength;
    }

    /**
     * @description Sets distance function used in cellular noise calculations
     * @remarks Default: EuclideanSq
     * @default FastNoiseLite.CellularDistanceFunction.EuclideanSq
     * @param {FastNoiseLite.CellularDistanceFunction} cellularDistanceFunction
     */
    SetCellularDistanceFunction(cellularDistanceFunction) {
        this._CellularDistanceFunction = cellularDistanceFunction;
    }

    /**
     * @description Sets return type from cellular noise calculations
     * @remarks Default: Distance
     * @default FastNoiseLite.CellularReturnType.Distance
     * @param {FastNoiseLite.CellularReturnType} cellularReturnType
     */
    SetCellularReturnType(cellularReturnType) {
        this._CellularReturnType = cellularReturnType;
    }

    /**
     * @description Sets the maximum distance a cellular point can move from it's grid position
     * @remarks Default: 1.0
     * @default 1.0
     * @param {number} cellularJitter
     */
    SetCellularJitter(cellularJitter) {
        this._CellularJitterModifier = cellularJitter;
    }

    /**
     * @description Sets the warp algorithm when using DomainWarp(...)
     * @remarks Default: OpenSimplex2
     * @default FastNoiseLite.DomainWarpType.OpenSimplex2
     * @param {FastNoiseLite.DomainWarpType} domainWarpType
     */
    SetDomainWarpType(domainWarpType) {
        this._DomainWarpType = domainWarpType;
        this._UpdateWarpTransformType3D();
    }

    /**
     * @description Sets the maximum warp distance from original position when using DomainWarp(...)
     * @remarks Default: 1.0
     * @default 1.0
     * @param {number} domainWarpAmp
     */
    SetDomainWarpAmp(domainWarpAmp) {
        this._DomainWarpAmp = domainWarpAmp;
    }

    /**
     * @description 2D/3D noise at given position using current settings
     * @param {number} x X coordinate
     * @param {number} y Y coordinate
     * @param {number} [z] Z coordinate
     * @return {number} Noise output bounded between -1...1
     */
    GetNoise(x, y, z) {
        /**
         * @description 2D noise at given position using current settings
         * @param {number} x
         * @param {number} y
         * @return {number} Noise output bounded between -1...1
         */
        let R2 = (x, y) => {
            x *= this._Frequency;
            y *= this._Frequency;

            switch (this._NoiseType) {
                case FastNoiseLite.NoiseType.OpenSimplex2:
                case FastNoiseLite.NoiseType.OpenSimplex2S:
                    const SQRT3 = 1.7320508075688772935274463415059;
                    const F2 = 0.5 * (SQRT3 - 1);
                    let t = (x + y) * F2;
                    x += t;
                    y += t;
                    break;
                default:
                    break;
            }

            switch (this._FractalType) {
                default:
                    return this._GenNoiseSingleR2(this._Seed, x, y);
                case FastNoiseLite.FractalType.FBm:
                    return this._GenFractalFBmR2(x, y);
                case FastNoiseLite.FractalType.Ridged:
                    return this._GenFractalRidgedR2(x, y);
                case FastNoiseLite.FractalType.PingPong:
                    return this._GenFractalPingPongR2(x, y);
            }
        };

        /**
         * @description 3D noise at given position using current settings
         * @param {number} x
         * @param {number} y
         * @param {number} z
         * @return {number} Noise output bounded between -1...1
         */
        let R3 = (x, y, z) => {
            x *= this._Frequency;
            y *= this._Frequency;
            z *= this._Frequency;

            switch (this._TransformType3D) {
                case FastNoiseLite.TransformType3D.ImproveXYPlanes: {
                    let xy = x + y;
                    let s2 = xy * -0.211324865405187;
                    z *= 0.577350269189626;
                    x += s2 - z;
                    y += s2 - z;
                    z += xy * 0.577350269189626;
                    break;
                }
                case FastNoiseLite.TransformType3D.ImproveXZPlanes: {
                    let xz = x + z;
                    let s2 = xz * -0.211324865405187;
                    y *= 0.577350269189626;
                    x += s2 - y;
                    z += s2 - y;
                    y += xz * 0.577350269189626;
                    break;
                }
                case FastNoiseLite.TransformType3D.DefaultOpenSimplex2:
                    const R3 = 2.0 / 3.0;
                    let r = (x + y + z) * R3;
                    x = r - x;
                    y = r - y;
                    z = r - z;
                    break;
                default:
                    break;
            }

            switch (this._FractalType) {
                default:
                    return this._GenNoiseSingleR3(this._Seed, x, y, z);
                case FastNoiseLite.FractalType.FBm:
                    return this._GenFractalFBmR3(x, y, z);
                case FastNoiseLite.FractalType.Ridged:
                    return this._GenFractalRidgedR3(x, y, z);
                case FastNoiseLite.FractalType.PingPong:
                    return this._GenFractalPingPongR3(x, y, z);
            }
        };

        if (arguments.length === 2) {
            return R2(x, y);
        }

        if (arguments.length === 3) {
            return R3(x, y, z);
        }
    }

    /**
     * @description 2D/3D warps the input position using current domain warp settings
     * @param {Vector2|Vector3} coord
     */
    DomainWrap(coord) {
        switch (this._FractalType) {
            default:
                this._DomainWarpSingle(coord);
                break;
            case FastNoiseLite.FractalType.DomainWarpProgressive:
                this._DomainWarpFractalProgressive(coord);
                break;
            case FastNoiseLite.FractalType.DomainWarpIndependent:
                this._DomainWarpFractalIndependent(coord);
                break;
        }
    }

    // prettier-ignore
    _Gradients2D = [
        0.130526192220052, 0.99144486137381, 0.38268343236509, 0.923879532511287, 0.608761429008721, 0.793353340291235, 0.793353340291235, 0.608761429008721,
        0.923879532511287, 0.38268343236509, 0.99144486137381, 0.130526192220051, 0.99144486137381, -0.130526192220051, 0.923879532511287, -0.38268343236509,
        0.793353340291235, -0.60876142900872, 0.608761429008721, -0.793353340291235, 0.38268343236509, -0.923879532511287, 0.130526192220052, -0.99144486137381,
        -0.130526192220052, -0.99144486137381, -0.38268343236509, -0.923879532511287, -0.608761429008721, -0.793353340291235, -0.793353340291235, -0.608761429008721,
        -0.923879532511287, -0.38268343236509, -0.99144486137381, -0.130526192220052, -0.99144486137381, 0.130526192220051, -0.923879532511287, 0.38268343236509,
        -0.793353340291235, 0.608761429008721, -0.608761429008721, 0.793353340291235, -0.38268343236509, 0.923879532511287, -0.130526192220052, 0.99144486137381,
        0.130526192220052, 0.99144486137381, 0.38268343236509, 0.923879532511287, 0.608761429008721, 0.793353340291235, 0.793353340291235, 0.608761429008721,
        0.923879532511287, 0.38268343236509, 0.99144486137381, 0.130526192220051, 0.99144486137381, -0.130526192220051, 0.923879532511287, -0.38268343236509,
        0.793353340291235, -0.60876142900872, 0.608761429008721, -0.793353340291235, 0.38268343236509, -0.923879532511287, 0.130526192220052, -0.99144486137381,
        -0.130526192220052, -0.99144486137381, -0.38268343236509, -0.923879532511287, -0.608761429008721, -0.793353340291235, -0.793353340291235, -0.608761429008721,
        -0.923879532511287, -0.38268343236509, -0.99144486137381, -0.130526192220052, -0.99144486137381, 0.130526192220051, -0.923879532511287, 0.38268343236509,
        -0.793353340291235, 0.608761429008721, -0.608761429008721, 0.793353340291235, -0.38268343236509, 0.923879532511287, -0.130526192220052, 0.99144486137381,
        0.130526192220052, 0.99144486137381, 0.38268343236509, 0.923879532511287, 0.608761429008721, 0.793353340291235, 0.793353340291235, 0.608761429008721,
        0.923879532511287, 0.38268343236509, 0.99144486137381, 0.130526192220051, 0.99144486137381, -0.130526192220051, 0.923879532511287, -0.38268343236509,
        0.793353340291235, -0.60876142900872, 0.608761429008721, -0.793353340291235, 0.38268343236509, -0.923879532511287, 0.130526192220052, -0.99144486137381,
        -0.130526192220052, -0.99144486137381, -0.38268343236509, -0.923879532511287, -0.608761429008721, -0.793353340291235, -0.793353340291235, -0.608761429008721,
        -0.923879532511287, -0.38268343236509, -0.99144486137381, -0.130526192220052, -0.99144486137381, 0.130526192220051, -0.923879532511287, 0.38268343236509,
        -0.793353340291235, 0.608761429008721, -0.608761429008721, 0.793353340291235, -0.38268343236509, 0.923879532511287, -0.130526192220052, 0.99144486137381,
        0.130526192220052, 0.99144486137381, 0.38268343236509, 0.923879532511287, 0.608761429008721, 0.793353340291235, 0.793353340291235, 0.608761429008721,
        0.923879532511287, 0.38268343236509, 0.99144486137381, 0.130526192220051, 0.99144486137381, -0.130526192220051, 0.923879532511287, -0.38268343236509,
        0.793353340291235, -0.60876142900872, 0.608761429008721, -0.793353340291235, 0.38268343236509, -0.923879532511287, 0.130526192220052, -0.99144486137381,
        -0.130526192220052, -0.99144486137381, -0.38268343236509, -0.923879532511287, -0.608761429008721, -0.793353340291235, -0.793353340291235, -0.608761429008721,
        -0.923879532511287, -0.38268343236509, -0.99144486137381, -0.130526192220052, -0.99144486137381, 0.130526192220051, -0.923879532511287, 0.38268343236509,
        -0.793353340291235, 0.608761429008721, -0.608761429008721, 0.793353340291235, -0.38268343236509, 0.923879532511287, -0.130526192220052, 0.99144486137381,
        0.130526192220052, 0.99144486137381, 0.38268343236509, 0.923879532511287, 0.608761429008721, 0.793353340291235, 0.793353340291235, 0.608761429008721,
        0.923879532511287, 0.38268343236509, 0.99144486137381, 0.130526192220051, 0.99144486137381, -0.130526192220051, 0.923879532511287, -0.38268343236509,
        0.793353340291235, -0.60876142900872, 0.608761429008721, -0.793353340291235, 0.38268343236509, -0.923879532511287, 0.130526192220052, -0.99144486137381,
        -0.130526192220052, -0.99144486137381, -0.38268343236509, -0.923879532511287, -0.608761429008721, -0.793353340291235, -0.793353340291235, -0.608761429008721,
        -0.923879532511287, -0.38268343236509, -0.99144486137381, -0.130526192220052, -0.99144486137381, 0.130526192220051, -0.923879532511287, 0.38268343236509,
        -0.793353340291235, 0.608761429008721, -0.608761429008721, 0.793353340291235, -0.38268343236509, 0.923879532511287, -0.130526192220052, 0.99144486137381,
        0.38268343236509, 0.923879532511287, 0.923879532511287, 0.38268343236509, 0.923879532511287, -0.38268343236509, 0.38268343236509, -0.923879532511287,
        -0.38268343236509, -0.923879532511287, -0.923879532511287, -0.38268343236509, -0.923879532511287, 0.38268343236509, -0.38268343236509, 0.923879532511287,
    ];

    // prettier-ignore
    _RandVecs2D = [
        -0.2700222198, -0.9628540911, 0.3863092627, -0.9223693152, 0.04444859006, -0.999011673, -0.5992523158, -0.8005602176, -0.7819280288, 0.6233687174, 0.9464672271, 0.3227999196, -0.6514146797, -0.7587218957, 0.9378472289, 0.347048376,
        -0.8497875957, -0.5271252623, -0.879042592, 0.4767432447, -0.892300288, -0.4514423508, -0.379844434, -0.9250503802, -0.9951650832, 0.0982163789, 0.7724397808, -0.6350880136, 0.7573283322, -0.6530343002, -0.9928004525, -0.119780055,
        -0.0532665713, 0.9985803285, 0.9754253726, -0.2203300762, -0.7665018163, 0.6422421394, 0.991636706, 0.1290606184, -0.994696838, 0.1028503788, -0.5379205513, -0.84299554, 0.5022815471, -0.8647041387, 0.4559821461, -0.8899889226,
        -0.8659131224, -0.5001944266, 0.0879458407, -0.9961252577, -0.5051684983, 0.8630207346, 0.7753185226, -0.6315704146, -0.6921944612, 0.7217110418, -0.5191659449, -0.8546734591, 0.8978622882, -0.4402764035, -0.1706774107, 0.9853269617,
        -0.9353430106, -0.3537420705, -0.9992404798, 0.03896746794, -0.2882064021, -0.9575683108, -0.9663811329, 0.2571137995, -0.8759714238, -0.4823630009, -0.8303123018, -0.5572983775, 0.05110133755, -0.9986934731, -0.8558373281, -0.5172450752,
        0.09887025282, 0.9951003332, 0.9189016087, 0.3944867976, -0.2439375892, -0.9697909324, -0.8121409387, -0.5834613061, -0.9910431363, 0.1335421355, 0.8492423985, -0.5280031709, -0.9717838994, -0.2358729591, 0.9949457207, 0.1004142068,
        0.6241065508, -0.7813392434, 0.662910307, 0.7486988212, -0.7197418176, 0.6942418282, -0.8143370775, -0.5803922158, 0.104521054, -0.9945226741, -0.1065926113, -0.9943027784, 0.445799684, -0.8951327509, 0.105547406, 0.9944142724,
        -0.992790267, 0.1198644477, -0.8334366408, 0.552615025, 0.9115561563, -0.4111755999, 0.8285544909, -0.5599084351, 0.7217097654, -0.6921957921, 0.4940492677, -0.8694339084, -0.3652321272, -0.9309164803, -0.9696606758, 0.2444548501,
        0.08925509731, -0.996008799, 0.5354071276, -0.8445941083, -0.1053576186, 0.9944343981, -0.9890284586, 0.1477251101, 0.004856104961, 0.9999882091, 0.9885598478, 0.1508291331, 0.9286129562, -0.3710498316, -0.5832393863, -0.8123003252,
        0.3015207509, 0.9534596146, -0.9575110528, 0.2883965738, 0.9715802154, -0.2367105511, 0.229981792, 0.9731949318, 0.955763816, -0.2941352207, 0.740956116, 0.6715534485, -0.9971513787, -0.07542630764, 0.6905710663, -0.7232645452,
        -0.290713703, -0.9568100872, 0.5912777791, -0.8064679708, -0.9454592212, -0.325740481, 0.6664455681, 0.74555369, 0.6236134912, 0.7817328275, 0.9126993851, -0.4086316587, -0.8191762011, 0.5735419353, -0.8812745759, -0.4726046147,
        0.9953313627, 0.09651672651, 0.9855650846, -0.1692969699, -0.8495980887, 0.5274306472, 0.6174853946, -0.7865823463, 0.8508156371, 0.52546432, 0.9985032451, -0.05469249926, 0.1971371563, -0.9803759185, 0.6607855748, -0.7505747292,
        -0.03097494063, 0.9995201614, -0.6731660801, 0.739491331, -0.7195018362, -0.6944905383, 0.9727511689, 0.2318515979, 0.9997059088, -0.0242506907, 0.4421787429, -0.8969269532, 0.9981350961, -0.061043673, -0.9173660799, -0.3980445648,
        -0.8150056635, -0.5794529907, -0.8789331304, 0.4769450202, 0.0158605829, 0.999874213, -0.8095464474, 0.5870558317, -0.9165898907, -0.3998286786, -0.8023542565, 0.5968480938, -0.5176737917, 0.8555780767, -0.8154407307, -0.5788405779,
        0.4022010347, -0.9155513791, -0.9052556868, -0.4248672045, 0.7317445619, 0.6815789728, -0.5647632201, -0.8252529947, -0.8403276335, -0.5420788397, -0.9314281527, 0.363925262, 0.5238198472, 0.8518290719, 0.7432803869, -0.6689800195,
        -0.985371561, -0.1704197369, 0.4601468731, 0.88784281, 0.825855404, 0.5638819483, 0.6182366099, 0.7859920446, 0.8331502863, -0.553046653, 0.1500307506, 0.9886813308, -0.662330369, -0.7492119075, -0.668598664, 0.743623444,
        0.7025606278, 0.7116238924, -0.5419389763, -0.8404178401, -0.3388616456, 0.9408362159, 0.8331530315, 0.5530425174, -0.2989720662, -0.9542618632, 0.2638522993, 0.9645630949, 0.124108739, -0.9922686234, -0.7282649308, -0.6852956957,
        0.6962500149, 0.7177993569, -0.9183535368, 0.3957610156, -0.6326102274, -0.7744703352, -0.9331891859, -0.359385508, -0.1153779357, -0.9933216659, 0.9514974788, -0.3076565421, -0.08987977445, -0.9959526224, 0.6678496916, 0.7442961705,
        0.7952400393, -0.6062947138, -0.6462007402, -0.7631674805, -0.2733598753, 0.9619118351, 0.9669590226, -0.254931851, -0.9792894595, 0.2024651934, -0.5369502995, -0.8436138784, -0.270036471, -0.9628500944, -0.6400277131, 0.7683518247,
        -0.7854537493, -0.6189203566, 0.06005905383, -0.9981948257, -0.02455770378, 0.9996984141, -0.65983623, 0.751409442, -0.6253894466, -0.7803127835, -0.6210408851, -0.7837781695, 0.8348888491, 0.5504185768, -0.1592275245, 0.9872419133,
        0.8367622488, 0.5475663786, -0.8675753916, -0.4973056806, -0.2022662628, -0.9793305667, 0.9399189937, 0.3413975472, 0.9877404807, -0.1561049093, -0.9034455656, 0.4287028224, 0.1269804218, -0.9919052235, -0.3819600854, 0.924178821,
        0.9754625894, 0.2201652486, -0.3204015856, -0.9472818081, -0.9874760884, 0.1577687387, 0.02535348474, -0.9996785487, 0.4835130794, -0.8753371362, -0.2850799925, -0.9585037287, -0.06805516006, -0.99768156, -0.7885244045, -0.6150034663,
        0.3185392127, -0.9479096845, 0.8880043089, 0.4598351306, 0.6476921488, -0.7619021462, 0.9820241299, 0.1887554194, 0.9357275128, -0.3527237187, -0.8894895414, 0.4569555293, 0.7922791302, 0.6101588153, 0.7483818261, 0.6632681526,
        -0.7288929755, -0.6846276581, 0.8729032783, -0.4878932944, 0.8288345784, 0.5594937369, 0.08074567077, 0.9967347374, 0.9799148216, -0.1994165048, -0.580730673, -0.8140957471, -0.4700049791, -0.8826637636, 0.2409492979, 0.9705377045,
        0.9437816757, -0.3305694308, -0.8927998638, -0.4504535528, -0.8069622304, 0.5906030467, 0.06258973166, 0.9980393407, -0.9312597469, 0.3643559849, 0.5777449785, 0.8162173362, -0.3360095855, -0.941858566, 0.697932075, -0.7161639607,
        -0.002008157227, -0.9999979837, -0.1827294312, -0.9831632392, -0.6523911722, 0.7578824173, -0.4302626911, -0.9027037258, -0.9985126289, -0.05452091251, -0.01028102172, -0.9999471489, -0.4946071129, 0.8691166802, -0.2999350194, 0.9539596344,
        0.8165471961, 0.5772786819, 0.2697460475, 0.962931498, -0.7306287391, -0.6827749597, -0.7590952064, -0.6509796216, -0.907053853, 0.4210146171, -0.5104861064, -0.8598860013, 0.8613350597, 0.5080373165, 0.5007881595, -0.8655698812,
        -0.654158152, 0.7563577938, -0.8382755311, -0.545246856, 0.6940070834, 0.7199681717, 0.06950936031, 0.9975812994, 0.1702942185, -0.9853932612, 0.2695973274, 0.9629731466, 0.5519612192, -0.8338697815, 0.225657487, -0.9742067022,
        0.4215262855, -0.9068161835, 0.4881873305, -0.8727388672, -0.3683854996, -0.9296731273, -0.9825390578, 0.1860564427, 0.81256471, 0.5828709909, 0.3196460933, -0.9475370046, 0.9570913859, 0.2897862643, -0.6876655497, -0.7260276109,
        -0.9988770922, -0.047376731, -0.1250179027, 0.992154486, -0.8280133617, 0.560708367, 0.9324863769, -0.3612051451, 0.6394653183, 0.7688199442, -0.01623847064, -0.9998681473, -0.9955014666, -0.09474613458, -0.81453315, 0.580117012,
        0.4037327978, -0.9148769469, 0.9944263371, 0.1054336766, -0.1624711654, 0.9867132919, -0.9949487814, -0.100383875, -0.6995302564, 0.7146029809, 0.5263414922, -0.85027327, -0.5395221479, 0.841971408, 0.6579370318, 0.7530729462,
        0.01426758847, -0.9998982128, -0.6734383991, 0.7392433447, 0.639412098, -0.7688642071, 0.9211571421, 0.3891908523, -0.146637214, -0.9891903394, -0.782318098, 0.6228791163, -0.5039610839, -0.8637263605, -0.7743120191, -0.6328039957,
    ];

    // prettier-ignore
    _Gradients3D = [
        0, 1, 1, 0, 0, -1, 1, 0, 0, 1, -1, 0, 0, -1, -1, 0,
        1, 0, 1, 0, -1, 0, 1, 0, 1, 0, -1, 0, -1, 0, -1, 0,
        1, 1, 0, 0, -1, 1, 0, 0, 1, -1, 0, 0, -1, -1, 0, 0,
        0, 1, 1, 0, 0, -1, 1, 0, 0, 1, -1, 0, 0, -1, -1, 0,
        1, 0, 1, 0, -1, 0, 1, 0, 1, 0, -1, 0, -1, 0, -1, 0,
        1, 1, 0, 0, -1, 1, 0, 0, 1, -1, 0, 0, -1, -1, 0, 0,
        0, 1, 1, 0, 0, -1, 1, 0, 0, 1, -1, 0, 0, -1, -1, 0,
        1, 0, 1, 0, -1, 0, 1, 0, 1, 0, -1, 0, -1, 0, -1, 0,
        1, 1, 0, 0, -1, 1, 0, 0, 1, -1, 0, 0, -1, -1, 0, 0,
        0, 1, 1, 0, 0, -1, 1, 0, 0, 1, -1, 0, 0, -1, -1, 0,
        1, 0, 1, 0, -1, 0, 1, 0, 1, 0, -1, 0, -1, 0, -1, 0,
        1, 1, 0, 0, -1, 1, 0, 0, 1, -1, 0, 0, -1, -1, 0, 0,
        0, 1, 1, 0, 0, -1, 1, 0, 0, 1, -1, 0, 0, -1, -1, 0,
        1, 0, 1, 0, -1, 0, 1, 0, 1, 0, -1, 0, -1, 0, -1, 0,
        1, 1, 0, 0, -1, 1, 0, 0, 1, -1, 0, 0, -1, -1, 0, 0,
        1, 1, 0, 0, 0, -1, 1, 0, -1, 1, 0, 0, 0, -1, -1, 0
    ];

    // prettier-ignore
    _RandVecs3D = [
        -0.7292736885, -0.6618439697, 0.1735581948, 0, 0.790292081, -0.5480887466, -0.2739291014, 0, 0.7217578935, 0.6226212466, -0.3023380997, 0, 0.565683137, -0.8208298145, -0.0790000257, 0, 0.760049034, -0.5555979497, -0.3370999617, 0, 0.3713945616, 0.5011264475, 0.7816254623, 0, -0.1277062463, -0.4254438999, -0.8959289049, 0, -0.2881560924, -0.5815838982, 0.7607405838, 0,
        0.5849561111, -0.662820239, -0.4674352136, 0, 0.3307171178, 0.0391653737, 0.94291689, 0, 0.8712121778, -0.4113374369, -0.2679381538, 0, 0.580981015, 0.7021915846, 0.4115677815, 0, 0.503756873, 0.6330056931, -0.5878203852, 0, 0.4493712205, 0.601390195, 0.6606022552, 0, -0.6878403724, 0.09018890807, -0.7202371714, 0, -0.5958956522, -0.6469350577, 0.475797649, 0,
        -0.5127052122, 0.1946921978, -0.8361987284, 0, -0.9911507142, -0.05410276466, -0.1212153153, 0, -0.2149721042, 0.9720882117, -0.09397607749, 0, -0.7518650936, -0.5428057603, 0.3742469607, 0, 0.5237068895, 0.8516377189, -0.02107817834, 0, 0.6333504779, 0.1926167129, -0.7495104896, 0, -0.06788241606, 0.3998305789, 0.9140719259, 0, -0.5538628599, -0.4729896695, -0.6852128902, 0,
        -0.7261455366, -0.5911990757, 0.3509933228, 0, -0.9229274737, -0.1782808786, 0.3412049336, 0, -0.6968815002, 0.6511274338, 0.3006480328, 0, 0.9608044783, -0.2098363234, -0.1811724921, 0, 0.06817146062, -0.9743405129, 0.2145069156, 0, -0.3577285196, -0.6697087264, -0.6507845481, 0, -0.1868621131, 0.7648617052, -0.6164974636, 0, -0.6541697588, 0.3967914832, 0.6439087246, 0,
        0.6993340405, -0.6164538506, 0.3618239211, 0, -0.1546665739, 0.6291283928, 0.7617583057, 0, -0.6841612949, -0.2580482182, -0.6821542638, 0, 0.5383980957, 0.4258654885, 0.7271630328, 0, -0.5026987823, -0.7939832935, -0.3418836993, 0, 0.3202971715, 0.2834415347, 0.9039195862, 0, 0.8683227101, -0.0003762656404, -0.4959995258, 0, 0.791120031, -0.08511045745, 0.6057105799, 0,
        -0.04011016052, -0.4397248749, 0.8972364289, 0, 0.9145119872, 0.3579346169, -0.1885487608, 0, -0.9612039066, -0.2756484276, 0.01024666929, 0, 0.6510361721, -0.2877799159, -0.7023778346, 0, -0.2041786351, 0.7365237271, 0.644859585, 0, -0.7718263711, 0.3790626912, 0.5104855816, 0, -0.3060082741, -0.7692987727, 0.5608371729, 0, 0.454007341, -0.5024843065, 0.7357899537, 0,
        0.4816795475, 0.6021208291, -0.6367380315, 0, 0.6961980369, -0.3222197429, 0.641469197, 0, -0.6532160499, -0.6781148932, 0.3368515753, 0, 0.5089301236, -0.6154662304, -0.6018234363, 0, -0.1635919754, -0.9133604627, -0.372840892, 0, 0.52408019, -0.8437664109, 0.1157505864, 0, 0.5902587356, 0.4983817807, -0.6349883666, 0, 0.5863227872, 0.494764745, 0.6414307729, 0,
        0.6779335087, 0.2341345225, 0.6968408593, 0, 0.7177054546, -0.6858979348, 0.120178631, 0, -0.5328819713, -0.5205125012, 0.6671608058, 0, -0.8654874251, -0.0700727088, -0.4960053754, 0, -0.2861810166, 0.7952089234, 0.5345495242, 0, -0.04849529634, 0.9810836427, -0.1874115585, 0, -0.6358521667, 0.6058348682, 0.4781800233, 0, 0.6254794696, -0.2861619734, 0.7258696564, 0,
        -0.2585259868, 0.5061949264, -0.8227581726, 0, 0.02136306781, 0.5064016808, -0.8620330371, 0, 0.200111773, 0.8599263484, 0.4695550591, 0, 0.4743561372, 0.6014985084, -0.6427953014, 0, 0.6622993731, -0.5202474575, -0.5391679918, 0, 0.08084972818, -0.6532720452, 0.7527940996, 0, -0.6893687501, 0.0592860349, 0.7219805347, 0, -0.1121887082, -0.9673185067, 0.2273952515, 0,
        0.7344116094, 0.5979668656, -0.3210532909, 0, 0.5789393465, -0.2488849713, 0.7764570201, 0, 0.6988182827, 0.3557169806, -0.6205791146, 0, -0.8636845529, -0.2748771249, -0.4224826141, 0, -0.4247027957, -0.4640880967, 0.777335046, 0, 0.5257722489, -0.8427017621, 0.1158329937, 0, 0.9343830603, 0.316302472, -0.1639543925, 0, -0.1016836419, -0.8057303073, -0.5834887393, 0,
        -0.6529238969, 0.50602126, -0.5635892736, 0, -0.2465286165, -0.9668205684, -0.06694497494, 0, -0.9776897119, -0.2099250524, -0.007368825344, 0, 0.7736893337, 0.5734244712, 0.2694238123, 0, -0.6095087895, 0.4995678998, 0.6155736747, 0, 0.5794535482, 0.7434546771, 0.3339292269, 0, -0.8226211154, 0.08142581855, 0.5627293636, 0, -0.510385483, 0.4703667658, 0.7199039967, 0,
        -0.5764971849, -0.07231656274, -0.8138926898, 0, 0.7250628871, 0.3949971505, -0.5641463116, 0, -0.1525424005, 0.4860840828, -0.8604958341, 0, -0.5550976208, -0.4957820792, 0.667882296, 0, -0.1883614327, 0.9145869398, 0.357841725, 0, 0.7625556724, -0.5414408243, -0.3540489801, 0, -0.5870231946, -0.3226498013, -0.7424963803, 0, 0.3051124198, 0.2262544068, -0.9250488391, 0,
        0.6379576059, 0.577242424, -0.5097070502, 0, -0.5966775796, 0.1454852398, -0.7891830656, 0, -0.658330573, 0.6555487542, -0.3699414651, 0, 0.7434892426, 0.2351084581, 0.6260573129, 0, 0.5562114096, 0.8264360377, -0.0873632843, 0, -0.3028940016, -0.8251527185, 0.4768419182, 0, 0.1129343818, -0.985888439, -0.1235710781, 0, 0.5937652891, -0.5896813806, 0.5474656618, 0,
        0.6757964092, -0.5835758614, -0.4502648413, 0, 0.7242302609, -0.1152719764, 0.6798550586, 0, -0.9511914166, 0.0753623979, -0.2992580792, 0, 0.2539470961, -0.1886339355, 0.9486454084, 0, 0.571433621, -0.1679450851, -0.8032795685, 0, -0.06778234979, 0.3978269256, 0.9149531629, 0, 0.6074972649, 0.733060024, -0.3058922593, 0, -0.5435478392, 0.1675822484, 0.8224791405, 0,
        -0.5876678086, -0.3380045064, -0.7351186982, 0, -0.7967562402, 0.04097822706, -0.6029098428, 0, -0.1996350917, 0.8706294745, 0.4496111079, 0, -0.02787660336, -0.9106232682, -0.4122962022, 0, -0.7797625996, -0.6257634692, 0.01975775581, 0, -0.5211232846, 0.7401644346, -0.4249554471, 0, 0.8575424857, 0.4053272873, -0.3167501783, 0, 0.1045223322, 0.8390195772, -0.5339674439, 0,
        0.3501822831, 0.9242524096, -0.1520850155, 0, 0.1987849858, 0.07647613266, 0.9770547224, 0, 0.7845996363, 0.6066256811, -0.1280964233, 0, 0.09006737436, -0.9750989929, -0.2026569073, 0, -0.8274343547, -0.542299559, 0.1458203587, 0, -0.3485797732, -0.415802277, 0.840000362, 0, -0.2471778936, -0.7304819962, -0.6366310879, 0, -0.3700154943, 0.8577948156, 0.3567584454, 0,
        0.5913394901, -0.548311967, -0.5913303597, 0, 0.1204873514, -0.7626472379, -0.6354935001, 0, 0.616959265, 0.03079647928, 0.7863922953, 0, 0.1258156836, -0.6640829889, -0.7369967419, 0, -0.6477565124, -0.1740147258, -0.7417077429, 0, 0.6217889313, -0.7804430448, -0.06547655076, 0, 0.6589943422, -0.6096987708, 0.4404473475, 0, -0.2689837504, -0.6732403169, -0.6887635427, 0,
        -0.3849775103, 0.5676542638, 0.7277093879, 0, 0.5754444408, 0.8110471154, -0.1051963504, 0, 0.9141593684, 0.3832947817, 0.131900567, 0, -0.107925319, 0.9245493968, 0.3654593525, 0, 0.377977089, 0.3043148782, 0.8743716458, 0, -0.2142885215, -0.8259286236, 0.5214617324, 0, 0.5802544474, 0.4148098596, -0.7008834116, 0, -0.1982660881, 0.8567161266, -0.4761596756, 0,
        -0.03381553704, 0.3773180787, -0.9254661404, 0, -0.6867922841, -0.6656597827, 0.2919133642, 0, 0.7731742607, -0.2875793547, -0.5652430251, 0, -0.09655941928, 0.9193708367, -0.3813575004, 0, 0.2715702457, -0.9577909544, -0.09426605581, 0, 0.2451015704, -0.6917998565, -0.6792188003, 0, 0.977700782, -0.1753855374, 0.1155036542, 0, -0.5224739938, 0.8521606816, 0.02903615945, 0,
        -0.7734880599, -0.5261292347, 0.3534179531, 0, -0.7134492443, -0.269547243, 0.6467878011, 0, 0.1644037271, 0.5105846203, -0.8439637196, 0, 0.6494635788, 0.05585611296, 0.7583384168, 0, -0.4711970882, 0.5017280509, -0.7254255765, 0, -0.6335764307, -0.2381686273, -0.7361091029, 0, -0.9021533097, -0.270947803, -0.3357181763, 0, -0.3793711033, 0.872258117, 0.3086152025, 0,
        -0.6855598966, -0.3250143309, 0.6514394162, 0, 0.2900942212, -0.7799057743, -0.5546100667, 0, -0.2098319339, 0.85037073, 0.4825351604, 0, -0.4592603758, 0.6598504336, -0.5947077538, 0, 0.8715945488, 0.09616365406, -0.4807031248, 0, -0.6776666319, 0.7118504878, -0.1844907016, 0, 0.7044377633, 0.312427597, 0.637304036, 0, -0.7052318886, -0.2401093292, -0.6670798253, 0,
        0.081921007, -0.7207336136, -0.6883545647, 0, -0.6993680906, -0.5875763221, -0.4069869034, 0, -0.1281454481, 0.6419895885, 0.7559286424, 0, -0.6337388239, -0.6785471501, -0.3714146849, 0, 0.5565051903, -0.2168887573, -0.8020356851, 0, -0.5791554484, 0.7244372011, -0.3738578718, 0, 0.1175779076, -0.7096451073, 0.6946792478, 0, -0.6134619607, 0.1323631078, 0.7785527795, 0,
        0.6984635305, -0.02980516237, -0.715024719, 0, 0.8318082963, -0.3930171956, 0.3919597455, 0, 0.1469576422, 0.05541651717, -0.9875892167, 0, 0.708868575, -0.2690503865, 0.6520101478, 0, 0.2726053183, 0.67369766, -0.68688995, 0, -0.6591295371, 0.3035458599, -0.6880466294, 0, 0.4815131379, -0.7528270071, 0.4487723203, 0, 0.9430009463, 0.1675647412, -0.2875261255, 0,
        0.434802957, 0.7695304522, -0.4677277752, 0, 0.3931996188, 0.594473625, 0.7014236729, 0, 0.7254336655, -0.603925654, 0.3301814672, 0, 0.7590235227, -0.6506083235, 0.02433313207, 0, -0.8552768592, -0.3430042733, 0.3883935666, 0, -0.6139746835, 0.6981725247, 0.3682257648, 0, -0.7465905486, -0.5752009504, 0.3342849376, 0, 0.5730065677, 0.810555537, -0.1210916791, 0,
        -0.9225877367, -0.3475211012, -0.167514036, 0, -0.7105816789, -0.4719692027, -0.5218416899, 0, -0.08564609717, 0.3583001386, 0.929669703, 0, -0.8279697606, -0.2043157126, 0.5222271202, 0, 0.427944023, 0.278165994, 0.8599346446, 0, 0.5399079671, -0.7857120652, -0.3019204161, 0, 0.5678404253, -0.5495413974, -0.6128307303, 0, -0.9896071041, 0.1365639107, -0.04503418428, 0,
        -0.6154342638, -0.6440875597, 0.4543037336, 0, 0.1074204368, -0.7946340692, 0.5975094525, 0, -0.3595449969, -0.8885529948, 0.28495784, 0, -0.2180405296, 0.1529888965, 0.9638738118, 0, -0.7277432317, -0.6164050508, -0.3007234646, 0, 0.7249729114, -0.00669719484, 0.6887448187, 0, -0.5553659455, -0.5336586252, 0.6377908264, 0, 0.5137558015, 0.7976208196, -0.3160000073, 0,
        -0.3794024848, 0.9245608561, -0.03522751494, 0, 0.8229248658, 0.2745365933, -0.4974176556, 0, -0.5404114394, 0.6091141441, 0.5804613989, 0, 0.8036581901, -0.2703029469, 0.5301601931, 0, 0.6044318879, 0.6832968393, 0.4095943388, 0, 0.06389988817, 0.9658208605, -0.2512108074, 0, 0.1087113286, 0.7402471173, -0.6634877936, 0, -0.713427712, -0.6926784018, 0.1059128479, 0,
        0.6458897819, -0.5724548511, -0.5050958653, 0, -0.6553931414, 0.7381471625, 0.159995615, 0, 0.3910961323, 0.9188871375, -0.05186755998, 0, -0.4879022471, -0.5904376907, 0.6429111375, 0, 0.6014790094, 0.7707441366, -0.2101820095, 0, -0.5677173047, 0.7511360995, 0.3368851762, 0, 0.7858573506, 0.226674665, 0.5753666838, 0, -0.4520345543, -0.604222686, -0.6561857263, 0,
        0.002272116345, 0.4132844051, -0.9105991643, 0, -0.5815751419, -0.5162925989, 0.6286591339, 0, -0.03703704785, 0.8273785755, 0.5604221175, 0, -0.5119692504, 0.7953543429, -0.3244980058, 0, -0.2682417366, -0.9572290247, -0.1084387619, 0, -0.2322482736, -0.9679131102, -0.09594243324, 0, 0.3554328906, -0.8881505545, 0.2913006227, 0, 0.7346520519, -0.4371373164, 0.5188422971, 0,
        0.9985120116, 0.04659011161, -0.02833944577, 0, -0.3727687496, -0.9082481361, 0.1900757285, 0, 0.91737377, -0.3483642108, 0.1925298489, 0, 0.2714911074, 0.4147529736, -0.8684886582, 0, 0.5131763485, -0.7116334161, 0.4798207128, 0, -0.8737353606, 0.18886992, -0.4482350644, 0, 0.8460043821, -0.3725217914, 0.3814499973, 0, 0.8978727456, -0.1780209141, -0.4026575304, 0,
        0.2178065647, -0.9698322841, -0.1094789531, 0, -0.1518031304, -0.7788918132, -0.6085091231, 0, -0.2600384876, -0.4755398075, -0.8403819825, 0, 0.572313509, -0.7474340931, -0.3373418503, 0, -0.7174141009, 0.1699017182, -0.6756111411, 0, -0.684180784, 0.02145707593, -0.7289967412, 0, -0.2007447902, 0.06555605789, -0.9774476623, 0, -0.1148803697, -0.8044887315, 0.5827524187, 0,
        -0.7870349638, 0.03447489231, 0.6159443543, 0, -0.2015596421, 0.6859872284, 0.6991389226, 0, -0.08581082512, -0.10920836, -0.9903080513, 0, 0.5532693395, 0.7325250401, -0.396610771, 0, -0.1842489331, -0.9777375055, -0.1004076743, 0, 0.0775473789, -0.9111505856, 0.4047110257, 0, 0.1399838409, 0.7601631212, -0.6344734459, 0, 0.4484419361, -0.845289248, 0.2904925424, 0
    ];

    _PrimeX = 501125321;
    _PrimeY = 1136930381;
    _PrimeZ = 1720413743;

    /**
     * @private
     * @param {number} a
     * @param {number} b
     * @param {number} t
     * @returns {number}
     */
    static _Lerp(a, b, t) {
        return a + t * (b - a);
    }

    /**
     * @private
     * @param {number} t
     * @returns {number}
     */
    static _InterpHermite(t) {
        return t * t * (3 - 2 * t);
    }

    /**
     * @private
     * @param t
     * @returns {number}
     */
    static _InterpQuintic(t) {
        return t * t * t * (t * (t * 6 - 15) + 10);
    }

    /**
     * @private
     * @param {number} a
     * @param {number} b
     * @param {number} c
     * @param {number} d
     * @param {number} t
     * @returns {number}
     */
    static _CubicLerp(a, b, c, d, t) {
        let p = d - c - (a - b);
        return t * t * t * p + t * t * (a - b - p) + t * (c - a) + b;
    }

    /**
     * @private
     * @param {number} t
     * @returns {number}
     */
    static _PingPong(t) {
        t -= Math.trunc(t * 0.5) * 2;
        return t < 1 ? t : 2 - t;
    }

    /**
     * @private
     */
    _CalculateFractalBounding() {
        let gain = Math.abs(this._Gain);
        let amp = gain;
        let ampFractal = 1.0;
        for (let i = 1; i < this._Octaves; i++) {
            ampFractal += amp;
            amp *= gain;
        }
        this._FractalBounding = 1 / ampFractal;
    }

    /**
     * @private
     * @param {number} seed
     * @param {number} xPrimed
     * @param {number} yPrimed
     * @returns {number}
     */
    _HashR2(seed, xPrimed, yPrimed) {
        let hash = seed ^ xPrimed ^ yPrimed;
        hash = Math.imul(hash, 0x27d4eb2d);
        return hash;
    }

    /**
     *
     * @param {number} seed
     * @param {number} xPrimed
     * @param {number} yPrimed
     * @param {number} zPrimed
     * @returns {number}
     */
    _HashR3(seed, xPrimed, yPrimed, zPrimed){
        let hash = seed ^ xPrimed ^ yPrimed ^ zPrimed;
        hash = Math.imul(hash, 0x27d4eb2d);
        return hash;
    }

    /**
     * @private
     * @param {number} seed
     * @param {number} xPrimed
     * @param {number} yPrimed
     * @returns {number}
     */
    _ValCoordR2(seed, xPrimed, yPrimed) {
        let hash = this._HashR2(seed, xPrimed, yPrimed);

        hash = Math.imul(hash, hash);
        hash ^= hash << 19;
        return hash * (1 / 2147483648.0);
    }

    /**
     *
     * @param {number} seed
     * @param {number} xPrimed
     * @param {number} yPrimed
     * @param {number} zPrimed
     * @returns {number}
     */
    _ValCoordR3(seed, xPrimed, yPrimed, zPrimed){
        let hash = this._HashR3(seed, xPrimed, yPrimed, zPrimed);

        hash = Math.imul(hash, hash);
        hash ^= hash << 19;
        return hash * (1 / 2147483648.0);
    }

    /**
     *
     * @param {number} seed
     * @param {number} xPrimed
     * @param {number} yPrimed
     * @param {number} xd
     * @param {number} yd
     * @returns {number}
     */
    _GradCoordR2(seed, xPrimed, yPrimed, xd, yd) {
        let hash = this._HashR2(seed, xPrimed, yPrimed);
        hash ^= hash >> 15;
        hash &= 127 << 1;

        let xg = this._Gradients2D[hash];
        let yg = this._Gradients2D[hash | 1];

        return xd * xg + yd * yg;
    }

    /**
     *
     * @param {number} seed
     * @param {number} xPrimed
     * @param {number} yPrimed
     * @param {number} zPrimed
     * @param {number} xd
     * @param {number} yd
     * @param {number} zd
     * @returns {number}
     */
    _GradCoordR3(seed, xPrimed, yPrimed, zPrimed, xd, yd, zd) {
        let hash = this._HashR3(seed, xPrimed, yPrimed, zPrimed);
        hash ^= hash >> 15;
        hash &= 63 << 2;

        let xg = this._Gradients3D[hash];
        let yg = this._Gradients3D[hash | 1];
        let zg = this._Gradients3D[hash | 2];

        return xd * xg + yd * yg + zd * zg;
    }

    /**
     * @private
     * @param {number} seed
     * @param {number} x
     * @param {number} y
     * @returns {number}
     */
    _GenNoiseSingleR2(seed, x, y) {
        switch (this._NoiseType) {
            case FastNoiseLite.NoiseType.OpenSimplex2:
                return this._SingleOpenSimplex2R2(seed, x, y);
            case FastNoiseLite.NoiseType.OpenSimplex2S:
                return this._SingleOpenSimplex2SR2(seed, x, y);
            case FastNoiseLite.NoiseType.Cellular:
                return this._SingleCellularR2(seed, x, y);
            case FastNoiseLite.NoiseType.Perlin:
                return this._SinglePerlinR2(seed, x, y);
            case FastNoiseLite.NoiseType.ValueCubic:
                return this._SingleValueCubicR2(seed, x, y);
            case FastNoiseLite.NoiseType.Value:
                return this._SingleValueR2(seed, x, y);
            default:
                return 0;
        }
    }

    /**
     * @private
     * @param {number} seed
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @returns {number}
     */
    _GenNoiseSingleR3(seed, x, y, z){
        switch (this._NoiseType) {
            case FastNoiseLite.NoiseType.OpenSimplex2:
                return this._SingleOpenSimplex2R3(seed, x, y, z);
            case FastNoiseLite.NoiseType.OpenSimplex2S:
                return this._SingleOpenSimplex2SR3(seed, x, y, z);
            case FastNoiseLite.NoiseType.Cellular:
                return this._SingleCellularR3(seed, x, y, z);
            case FastNoiseLite.NoiseType.Perlin:
                return this._SinglePerlinR3(seed, x, y, z);
            case FastNoiseLite.NoiseType.ValueCubic:
                return this._SingleValueCubicR3(seed, x, y, z);
            case FastNoiseLite.NoiseType.Value:
                return this._SingleValueR3(seed, x, y, z);
            default:
                return 0;
        }
    }

    /**
     * @private
     */
    _UpdateTransformType3D() {
        switch (this._RotationType3D) {
            case FastNoiseLite.RotationType3D.ImproveXYPlanes:
                this._TransformType3D = FastNoiseLite.TransformType3D.ImproveXYPlanes;
                break;
            case FastNoiseLite.RotationType3D.ImproveXZPlanes:
                this._TransformType3D = FastNoiseLite.TransformType3D.ImproveXZPlanes;
                break;
            default:
                switch (this._NoiseType) {
                    case FastNoiseLite.NoiseType.OpenSimplex2:
                    case FastNoiseLite.NoiseType.OpenSimplex2S:
                        this._TransformType3D = FastNoiseLite.TransformType3D.DefaultOpenSimplex2;
                        break;
                    default:
                        this._TransformType3D = FastNoiseLite.TransformType3D.None;
                        break;
                }
                break;
        }
    }

    /**
     * @private
     */
    _UpdateWarpTransformType3D() {
        switch (this._RotationType3D) {
            case FastNoiseLite.RotationType3D.ImproveXYPlanes:
                this._WarpTransformType3D = FastNoiseLite.TransformType3D.ImproveXYPlanes;
                break;
            case FastNoiseLite.RotationType3D.ImproveXZPlanes:
                this._WarpTransformType3D = FastNoiseLite.TransformType3D.ImproveXZPlanes;
                break;
            default:
                switch (this._DomainWarpType) {
                    case FastNoiseLite.DomainWarpType.OpenSimplex2:
                    case FastNoiseLite.DomainWarpType.OpenSimplex2Reduced:
                        this._WarpTransformType3D = FastNoiseLite.TransformType3D.DefaultOpenSimplex2;
                        break;
                    default:
                        this._WarpTransformType3D = FastNoiseLite.TransformType3D.None;
                        break;
                }
                break;
        }
    }

    /**
     * @private
     * @param {number} x
     * @param {number} y
     * @returns {number}
     */
    _GenFractalFBmR2(x,y) {
        let seed = this._Seed;
        let sum = 0;
        let amp = this._FractalBounding;

        for (let i = 0; i < this._Octaves; i++) {
            let noise = this._GenNoiseSingleR2(seed++, x, y);
            sum += noise * amp;
            amp *= FastNoiseLite._Lerp(1.0, Math.min(noise + 1, 2) * 0.5, this._WeightedStrength);

            x *= this._Lacunarity;
            y *= this._Lacunarity;
            amp *= this._Gain;
        }
        return sum;
    }

    /**
     * @private
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @returns {number}
     */
    _GenFractalFBmR3(x,y,z){
        let seed = this._Seed;
        let sum = 0;
        let amp = this._FractalBounding;

        for (let i = 0; i < this._Octaves; i++) {
            let noise = this._GenNoiseSingleR3(seed++, x, y, z);
            sum += noise * amp;
            amp *= FastNoiseLite._Lerp(1.0, (noise + 1) * 0.5, this._WeightedStrength);

            x *= this._Lacunarity;
            y *= this._Lacunarity;
            z *= this._Lacunarity;
            amp *= this._Gain;
        }
        return sum;
    }

    /**
     * @private
     * @param {number} x
     * @param {number} y
     * @returns {number}
     */
    _GenFractalRidgedR2(x,y) {
        let seed = this._Seed;
        let sum = 0;
        let amp = this._FractalBounding;

        for (let i = 0; i < this._Octaves; i++) {
            let noise = Math.abs(this._GenNoiseSingleR2(seed++, x, y));
            sum += (noise * -2 + 1) * amp;
            amp *= FastNoiseLite._Lerp(1.0, 1 - noise, this._WeightedStrength);

            x *= this._Lacunarity;
            y *= this._Lacunarity;
            amp *= this._Gain;
        }
        return sum;
    }

    /**
     * @private
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @returns {number}
     */
    _GenFractalRidgedR3(x,y,z){
        let seed = this._Seed;
        let sum = 0;
        let amp = this._FractalBounding;

        for (let i = 0; i < this._Octaves; i++) {
            let noise = Math.abs(this._GenNoiseSingleR3(seed++, x, y, z));
            sum += (noise * -2 + 1) * amp;
            amp *= FastNoiseLite._Lerp(1.0, 1 - noise, this._WeightedStrength);

            x *= this._Lacunarity;
            y *= this._Lacunarity;
            z *= this._Lacunarity;
            amp *= this._Gain;
        }
        return sum;
    }

    /**
     * @private
     * @param {number} x
     * @param {number} y
     * @returns {number}
     */
    _GenFractalPingPongR2(x,y) {
        let seed = this._Seed;
        let sum = 0;
        let amp = this._FractalBounding;

        for (let i = 0; i < this._Octaves; i++) {
            let noise = FastNoiseLite._PingPong(
                (this._GenNoiseSingleR2(seed++, x, y) + 1) * this._PingPongStrength
            );
            sum += (noise - 0.5) * 2 * amp;
            amp *= FastNoiseLite._Lerp(1.0, noise, this._WeightedStrength);

            x *= this._Lacunarity;
            y *= this._Lacunarity;
            amp *= this._Gain;
        }
        return sum;
    }

    /**
     * @private
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @returns {number}
     */
    _GenFractalPingPongR3(x,y,z){
        let seed = this._Seed;
        let sum = 0;
        let amp = this._FractalBounding;

        for (let i = 0; i < this._Octaves; i++) {
            let noise = FastNoiseLite._PingPong(
                (this._GenNoiseSingleR3(seed++, x, y, z) + 1) * this._PingPongStrength
            );
            sum += (noise - 0.5) * 2 * amp;
            amp *= FastNoiseLite._Lerp(1.0, noise, this._WeightedStrength);

            x *= this._Lacunarity;
            y *= this._Lacunarity;
            z *= this._Lacunarity;
            amp *= this._Gain;
        }
        return sum;
    }

    /**
     *
     * @param {number} seed
     * @param {number} x
     * @param {number} y
     * @returns {number}
     */
    _SingleOpenSimplex2R2(seed,x,y) {
        const SQRT3 = 1.7320508075688772935274463415059;
        const G2 = (3 - SQRT3) / 6;

        let i = Math.floor(x);
        let j = Math.floor(y);
        let xi = x - i;
        let yi = y - j;

        let t = (xi + yi) * G2;
        let x0 = xi - t;
        let y0 = yi - t;

        i = Math.imul(i, this._PrimeX);
        j = Math.imul(j, this._PrimeY);

        let n0, n1, n2;

        let a = 0.5 - x0 * x0 - y0 * y0;

        if (a <= 0) {
            n0 = 0;
        } else {
            n0 = a * a * (a * a) * this._GradCoordR2(seed, i, j, x0, y0);
        }

        let c = 2 * (1 - 2 * G2) * (1 / G2 - 2) * t + (-2 * (1 - 2 * G2) * (1 - 2 * G2) + a);

        if (c <= 0) {
            n2 = 0;
        } else {
            let x2 = x0 + (2 * G2 - 1);
            let y2 = y0 + (2 * G2 - 1);
            n2 = c * c * (c * c) * this._GradCoordR2(seed, i + this._PrimeX, j + this._PrimeY, x2, y2);
        }

        if (y0 > x0) {
            let x1 = x0 + G2;
            let y1 = y0 + (G2 - 1);
            let b = 0.5 - x1 * x1 - y1 * y1;
            if (b <= 0) {
                n1 = 0;
            } else {
                n1 = b * b * (b * b) * this._GradCoordR2(seed, i, j + this._PrimeY, x1, y1);
            }
        } else {
            let x1 = x0 + (G2 - 1);
            let y1 = y0 + G2;
            let b = 0.5 - x1 * x1 - y1 * y1;
            if (b <= 0) {
                n1 = 0;
            } else {
                n1 = b * b * (b * b) * this._GradCoordR2(seed, i + this._PrimeX, j, x1, y1);
            }
        }
        return (n0 + n1 + n2) * 99.83685446303647;
    }

    /**
     * @private
     * @param {number} seed
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @returns {number}
     */
    _SingleOpenSimplex2R3(seed,x,y,z){
        let i = Math.round(x);
        let j = Math.round(y);
        let k = Math.round(z);
        let x0 = x - i;
        let y0 = y - j;
        let z0 = z - k;

        let yNSign = Math.trunc((-1.0 - y0) | 1);
        let xNSign = Math.trunc((-1.0 - x0) | 1);
        let zNSign = Math.trunc((-1.0 - z0) | 1);

        let ax0 = xNSign * -x0;
        let ay0 = yNSign * -y0;
        let az0 = zNSign * -z0;
        i = Math.imul(i, this._PrimeX);
        j = Math.imul(j, this._PrimeY);
        k = Math.imul(k, this._PrimeZ);

        let value = 0;
        let a = 0.6 - x0 * x0 - (y0 * y0 + z0 * z0);

        for (let l = 0; ; l++) {
            if (a > 0) {
                value += a * a * (a * a) * this._GradCoordR3(seed, i, j, k, x0, y0, z0);
            }

            if (ax0 >= ay0 && ax0 >= az0) {
                let b = a + ax0 + ax0;
                if (b > 1) {
                    b -= 1;
                    value +=
                        b *
                        b *
                        (b * b) *
                        this._GradCoordR3(
                            seed,
                            i - xNSign * this._PrimeX,
                            j,
                            k,
                            x0 + xNSign,
                            y0,
                            z0
                        );
                }
            } else if (ay0 > ax0 && ay0 >= az0) {
                let b = a + ay0 + ay0;
                if (b > 1) {
                    b -= 1;
                    value +=
                        b *
                        b *
                        (b * b) *
                        this._GradCoordR3(
                            seed,
                            i,
                            j - yNSign * this._PrimeY,
                            k,
                            x0,
                            y0 + yNSign,
                            z0
                        );
                }
            } else {
                let b = a + az0 + az0;
                if (b > 1) {
                    b -= 1;
                    value +=
                        b *
                        b *
                        (b * b) *
                        this._GradCoordR3(
                            seed,
                            i,
                            j,
                            k - zNSign * this._PrimeZ,
                            x0,
                            y0,
                            z0 + zNSign
                        );
                }
            }

            if (l === 1) {
                break;
            }

            ax0 = 0.5 - ax0;
            ay0 = 0.5 - ay0;
            az0 = 0.5 - az0;

            x0 = xNSign * ax0;
            y0 = yNSign * ay0;
            z0 = zNSign * az0;

            a += 0.75 - ax0 - (ay0 + az0);

            i += (xNSign >> 1) & this._PrimeX;
            j += (yNSign >> 1) & this._PrimeY;
            k += (zNSign >> 1) & this._PrimeZ;

            xNSign = -xNSign;
            yNSign = -yNSign;
            zNSign = -zNSign;

            seed = ~seed;
        }
        return value * 32.69428253173828125;
    }

    /**
     * @private
     * @param {number} seed
     * @param {number} x
     * @param {number} y
     * @returns {number}
     */
    _SingleOpenSimplex2SR2(seed,x,y) {
        // 2D OpenSimplex2S case is a modified 2D simplex noise.

        const SQRT3 = 1.7320508075688772935274463415059;
        const G2 = (3 - SQRT3) / 6;

        /*
         * --- Skew moved to TransformNoiseCoordinate method ---
         * final FNLfloat F2 = 0.5f * (SQRT3 - 1);
         * FNLfloat s = (x + y) * F2;
         * x += s; y += s;
         */

        let i = Math.floor(x);
        let j = Math.floor(y);
        let xi = x - i;
        let yi = y - j;

        i = Math.imul(i, this._PrimeX);
        j = Math.imul(j, this._PrimeY);
        let i1 = i + this._PrimeX;
        let j1 = j + this._PrimeY;

        let t = (xi + yi) * G2;
        let x0 = xi - t;
        let y0 = yi - t;

        let a0 = 2.0 / 3.0 - x0 * x0 - y0 * y0;
        let value = a0 * a0 * (a0 * a0) * this._GradCoordR2(seed, i, j, x0, y0);
        let a1 = 2 * (1 - 2 * G2) * (1 / G2 - 2) * t + (-2 * (1 - 2 * G2) * (1 - 2 * G2) + a0);
        let x1 = x0 - (1 - 2 * G2);
        let y1 = y0 - (1 - 2 * G2);
        value += a1 * a1 * (a1 * a1) * this._GradCoordR2(seed, i1, j1, x1, y1);

        // Nested conditionals were faster than compact bit logic/arithmetic.
        let xmyi = xi - yi;
        if (t > G2) {
            if (xi + xmyi > 1) {
                let x2 = x0 + (3 * G2 - 2);
                let y2 = y0 + (3 * G2 - 1);
                let a2 = 2.0 / 3.0 - x2 * x2 - y2 * y2;
                if (a2 > 0) {
                    value +=
                        a2 *
                        a2 *
                        (a2 * a2) *
                        this._GradCoordR2(seed, i + (this._PrimeX << 1), j + this._PrimeY, x2, y2);
                }
            } else {
                let x2 = x0 + G2;
                let y2 = y0 + (G2 - 1);
                let a2 = 2.0 / 3.0 - x2 * x2 - y2 * y2;
                if (a2 > 0) {
                    value +=
                        a2 * a2 * (a2 * a2) * this._GradCoordR2(seed, i, j + this._PrimeY, x2, y2);
                }
            }

            if (yi - xmyi > 1) {
                let x3 = x0 + (3 * G2 - 1);
                let y3 = y0 + (3 * G2 - 2);
                let a3 = 2.0 / 3.0 - x3 * x3 - y3 * y3;
                if (a3 > 0) {
                    value +=
                        a3 *
                        a3 *
                        (a3 * a3) *
                        this._GradCoordR2(seed, i + this._PrimeX, j + (this._PrimeY << 1), x3, y3);
                }
            } else {
                let x3 = x0 + (G2 - 1);
                let y3 = y0 + G2;
                let a3 = 2.0 / 3.0 - x3 * x3 - y3 * y3;
                if (a3 > 0) {
                    value +=
                        a3 * a3 * (a3 * a3) * this._GradCoordR2(seed, i + this._PrimeX, j, x3, y3);
                }
            }
        } else {
            if (xi + xmyi < 0) {
                let x2 = x0 + (1 - G2);
                let y2 = y0 - G2;
                let a2 = 2.0 / 3.0 - x2 * x2 - y2 * y2;
                if (a2 > 0) {
                    value +=
                        a2 * a2 * (a2 * a2) * this._GradCoordR2(seed, i - this._PrimeX, j, x2, y2);
                }
            } else {
                let x2 = x0 + (G2 - 1);
                let y2 = y0 + G2;
                let a2 = 2.0 / 3.0 - x2 * x2 - y2 * y2;
                if (a2 > 0) {
                    value +=
                        a2 * a2 * (a2 * a2) * this._GradCoordR2(seed, i + this._PrimeX, j, x2, y2);
                }
            }

            if (yi < xmyi) {
                let x2 = x0 - G2;
                let y2 = y0 - (G2 - 1);
                let a2 = 2.0 / 3.0 - x2 * x2 - y2 * y2;
                if (a2 > 0) {
                    value +=
                        a2 * a2 * (a2 * a2) * this._GradCoordR2(seed, i, j - this._PrimeY, x2, y2);
                }
            } else {
                let x2 = x0 + G2;
                let y2 = y0 + (G2 - 1);
                let a2 = 2.0 / 3.0 - x2 * x2 - y2 * y2;
                if (a2 > 0) {
                    value +=
                        a2 * a2 * (a2 * a2) * this._GradCoordR2(seed, i, j + this._PrimeY, x2, y2);
                }
            }
        }

        return value * 18.24196194486065;
    }

    /**
     * @private
     * @param {number} seed
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @returns {number}
     */
    _SingleOpenSimplex2SR3 (seed, x, y, z) {
        // 3D OpenSimplex2S case uses two offset rotated cube grids.

        /*
         * --- Rotation moved to TransformNoiseCoordinate method ---
         * final FNLfloat R3 = (FNLfloat)(2.0 / 3.0);
         * FNLfloat r = (x + y + z) * R3; // Rotation, not skew
         * x = r - x; y = r - y; z = r - z;
         */

        let i = Math.floor(x);
        let j = Math.floor(y);
        let k = Math.floor(z);
        let xi = x - i;
        let yi = y - j;
        let zi = z - k;

        i = Math.imul(i, this._PrimeX);
        j = Math.imul(j, this._PrimeY);
        k = Math.imul(k, this._PrimeZ);
        let seed2 = seed + 1293373;

        let xNMask = Math.trunc(-0.5 - xi);
        let yNMask = Math.trunc(-0.5 - yi);
        let zNMask = Math.trunc(-0.5 - zi);

        let x0 = xi + xNMask;
        let y0 = yi + yNMask;
        let z0 = zi + zNMask;
        let a0 = 0.75 - x0 * x0 - y0 * y0 - z0 * z0;
        let value =
            a0 *
            a0 *
            (a0 * a0) *
            this._GradCoordR3(
                seed,
                i + (xNMask & this._PrimeX),
                j + (yNMask & this._PrimeY),
                k + (zNMask & this._PrimeZ),
                x0,
                y0,
                z0
            );

        let x1 = xi - 0.5;
        let y1 = yi - 0.5;
        let z1 = zi - 0.5;
        let a1 = 0.75 - x1 * x1 - y1 * y1 - z1 * z1;
        value +=
            a1 *
            a1 *
            (a1 * a1) *
            this._GradCoordR3(seed2, i + this._PrimeX, j + this._PrimeY, k + this._PrimeZ, x1, y1, z1);

        let xAFlipMask0 = ((xNMask | 1) << 1) * x1;
        let yAFlipMask0 = ((yNMask | 1) << 1) * y1;
        let zAFlipMask0 = ((zNMask | 1) << 1) * z1;
        let xAFlipMask1 = (-2 - (xNMask << 2)) * x1 - 1.0;
        let yAFlipMask1 = (-2 - (yNMask << 2)) * y1 - 1.0;
        let zAFlipMask1 = (-2 - (zNMask << 2)) * z1 - 1.0;

        let skip5 = false;
        let a2 = xAFlipMask0 + a0;
        if (a2 > 0) {
            let x2 = x0 - (xNMask | 1);
            value +=
                a2 *
                a2 *
                (a2 * a2) *
                this._GradCoordR3(
                    seed,
                    i + (~xNMask & this._PrimeX),
                    j + (yNMask & this._PrimeY),
                    k + (zNMask & this._PrimeZ),
                    x2,
                    y0,
                    z0
                );
        } else {
            let a3 = yAFlipMask0 + zAFlipMask0 + a0;

            if (a3 > 0) {
                let x3 = x0;
                let y3 = y0 - (yNMask | 1);
                let z3 = z0 - (zNMask | 1);
                value +=
                    a3 *
                    a3 *
                    (a3 * a3) *
                    this._GradCoordR3(
                        seed,
                        i + (xNMask & this._PrimeX),
                        j + (~yNMask & this._PrimeY),
                        k + (~zNMask & this._PrimeZ),
                        x3,
                        y3,
                        z3
                    );
            }

            let a4 = xAFlipMask1 + a1;
            if (a4 > 0) {
                let x4 = (xNMask | 1) + x1;
                value +=
                    a4 *
                    a4 *
                    (a4 * a4) *
                    this._GradCoordR3(
                        seed2,
                        i + (xNMask & (this._PrimeX * 2)),
                        j + this._PrimeY,
                        k + this._PrimeZ,
                        x4,
                        y1,
                        z1
                    );
                skip5 = true;
            }
        }

        let skip9 = false;
        let a6 = yAFlipMask0 + a0;
        if (a6 > 0) {
            let x6 = x0;
            let y6 = y0 - (yNMask | 1);
            value +=
                a6 *
                a6 *
                (a6 * a6) *
                this._GradCoordR3(
                    seed,
                    i + (xNMask & this._PrimeX),
                    j + (~yNMask & this._PrimeY),
                    k + (zNMask & this._PrimeZ),
                    x6,
                    y6,
                    z0
                );
        } else {
            let a7 = xAFlipMask0 + zAFlipMask0 + a0;
            if (a7 > 0) {
                let x7 = x0 - (xNMask | 1);
                let y7 = y0;
                let z7 = z0 - (zNMask | 1);
                value +=
                    a7 *
                    a7 *
                    (a7 * a7) *
                    this._GradCoordR3(
                        seed,
                        i + (~xNMask & this._PrimeX),
                        j + (yNMask & this._PrimeY),
                        k + (~zNMask & this._PrimeZ),
                        x7,
                        y7,
                        z7
                    );
            }

            let a8 = yAFlipMask1 + a1;
            if (a8 > 0) {
                let x8 = x1;
                let y8 = (yNMask | 1) + y1;
                value +=
                    a8 *
                    a8 *
                    (a8 * a8) *
                    this._GradCoordR3(
                        seed2,
                        i + this._PrimeX,
                        j + (yNMask & (this._PrimeY << 1)),
                        k + this._PrimeZ,
                        x8,
                        y8,
                        z1
                    );
                skip9 = true;
            }
        }

        let skipD = false;
        let aA = zAFlipMask0 + a0;
        if (aA > 0) {
            let xA = x0;
            let yA = y0;
            let zA = z0 - (zNMask | 1);
            value +=
                aA *
                aA *
                (aA * aA) *
                this._GradCoordR3(
                    seed,
                    i + (xNMask & this._PrimeX),
                    j + (yNMask & this._PrimeY),
                    k + (~zNMask & this._PrimeZ),
                    xA,
                    yA,
                    zA
                );
        } else {
            let aB = xAFlipMask0 + yAFlipMask0 + a0;
            if (aB > 0) {
                let xB = x0 - (xNMask | 1);
                let yB = y0 - (yNMask | 1);
                value +=
                    aB *
                    aB *
                    (aB * aB) *
                    this._GradCoordR3(
                        seed,
                        i + (~xNMask & this._PrimeX),
                        j + (~yNMask & this._PrimeY),
                        k + (zNMask & this._PrimeZ),
                        xB,
                        yB,
                        z0
                    );
            }

            let aC = zAFlipMask1 + a1;
            if (aC > 0) {
                let xC = x1;
                let yC = y1;
                let zC = (zNMask | 1) + z1;
                value +=
                    aC *
                    aC *
                    (aC * aC) *
                    this._GradCoordR3(
                        seed2,
                        i + this._PrimeX,
                        j + this._PrimeY,
                        k + (zNMask & (this._PrimeZ << 1)),
                        xC,
                        yC,
                        zC
                    );
                skipD = true;
            }
        }

        if (!skip5) {
            let a5 = yAFlipMask1 + zAFlipMask1 + a1;
            if (a5 > 0) {
                let x5 = x1;
                let y5 = (yNMask | 1) + y1;
                let z5 = (zNMask | 1) + z1;
                value +=
                    a5 *
                    a5 *
                    (a5 * a5) *
                    this._GradCoordR3(
                        seed2,
                        i + this._PrimeX,
                        j + (yNMask & (this._PrimeY << 1)),
                        k + (zNMask & (this._PrimeZ << 1)),
                        x5,
                        y5,
                        z5
                    );
            }
        }

        if (!skip9) {
            let a9 = xAFlipMask1 + zAFlipMask1 + a1;
            if (a9 > 0) {
                let x9 = (xNMask | 1) + x1;
                let y9 = y1;
                let z9 = (zNMask | 1) + z1;
                value +=
                    a9 *
                    a9 *
                    (a9 * a9) *
                    this._GradCoordR3(
                        seed2,
                        i + (xNMask & (this._PrimeX * 2)),
                        j + this._PrimeY,
                        k + (zNMask & (this._PrimeZ << 1)),
                        x9,
                        y9,
                        z9
                    );
            }
        }

        if (!skipD) {
            let aD = xAFlipMask1 + yAFlipMask1 + a1;
            if (aD > 0) {
                let xD = (xNMask | 1) + x1;
                let yD = (yNMask | 1) + y1;
                value +=
                    aD *
                    aD *
                    (aD * aD) *
                    this._GradCoordR3(
                        seed2,
                        i + (xNMask & (this._PrimeX << 1)),
                        j + (yNMask & (this._PrimeY << 1)),
                        k + this._PrimeZ,
                        xD,
                        yD,
                        z1
                    );
            }
        }

        return value * 9.046026385208288;
    }

    /**
     * @private
     * @param {number} seed
     * @param {number} x
     * @param {number} y
     * @returns {number}
     */
    _SingleCellularR2(seed,x,y) {
        /**
         *
         * @param {number} seed
         * @param {number} x
         * @param {number} y
         * @returns {number}
         */
        let xr = Math.round(x);
        let yr = Math.round(y);

        let distance0 = Number.MAX_VALUE;
        let distance1 = Number.MAX_VALUE;

        let closestHash = 0;

        let cellularJitter = 0.43701595 * this._CellularJitterModifier;

        let xPrimed = (xr - 1) * this._PrimeX;
        let yPrimedBase = (yr - 1) * this._PrimeY;

        switch (this._CellularDistanceFunction) {
            default:
            case FastNoiseLite.CellularDistanceFunction.Euclidean:
            case FastNoiseLite.CellularDistanceFunction.EuclideanSq:
                for (let xi = xr - 1; xi <= xr + 1; xi++) {
                    let yPrimed = yPrimedBase;

                    for (let yi = yr - 1; yi <= yr + 1; yi++) {
                        let hash = this._HashR2(seed, xPrimed, yPrimed);
                        let idx = hash & (255 << 1);

                        let vecX = xi - x + this._RandVecs2D[idx] * cellularJitter;
                        let vecY = yi - y + this._RandVecs2D[idx | 1] * cellularJitter;

                        let newDistance = vecX * vecX + vecY * vecY;

                        distance1 = Math.max(Math.min(distance1, newDistance), distance0);
                        if (newDistance < distance0) {
                            distance0 = newDistance;
                            closestHash = hash;
                        }
                        yPrimed += this._PrimeY;
                    }
                    xPrimed += this._PrimeX;
                }
                break;
            case FastNoiseLite.CellularDistanceFunction.Manhattan:
                for (let xi = xr - 1; xi <= xr + 1; xi++) {
                    let yPrimed = yPrimedBase;

                    for (let yi = yr - 1; yi <= yr + 1; yi++) {
                        let hash = this._HashR2(seed, xPrimed, yPrimed);
                        let idx = hash & (255 << 1);

                        let vecX = xi - x + this._RandVecs2D[idx] * cellularJitter;
                        let vecY = yi - y + this._RandVecs2D[idx | 1] * cellularJitter;

                        let newDistance = Math.abs(vecX) + Math.abs(vecY);

                        distance1 = Math.max(Math.min(distance1, newDistance), distance0);
                        if (newDistance < distance0) {
                            distance0 = newDistance;
                            closestHash = hash;
                        }
                        yPrimed += this._PrimeY;
                    }
                    xPrimed += this._PrimeX;
                }
                break;
            case FastNoiseLite.CellularDistanceFunction.Hybrid:
                for (let xi = xr - 1; xi <= xr + 1; xi++) {
                    let yPrimed = yPrimedBase;

                    for (let yi = yr - 1; yi <= yr + 1; yi++) {
                        let hash = this._HashR2(seed, xPrimed, yPrimed);
                        let idx = hash & (255 << 1);

                        let vecX = xi - x + this._RandVecs2D[idx] * cellularJitter;
                        let vecY = yi - y + this._RandVecs2D[idx | 1] * cellularJitter;

                        let newDistance =
                            Math.abs(vecX) + Math.abs(vecY) + (vecX * vecX + vecY * vecY);

                        distance1 = Math.max(Math.min(distance1, newDistance), distance0);
                        if (newDistance < distance0) {
                            distance0 = newDistance;
                            closestHash = hash;
                        }
                        yPrimed += this._PrimeY;
                    }
                    xPrimed += this._PrimeX;
                }
                break;
        }

        if (
            this._CellularDistanceFunction === FastNoiseLite.CellularDistanceFunction.Euclidean &&
            this._CellularReturnType !== FastNoiseLite.CellularReturnType.CellValue
        ) {
            distance0 = Math.sqrt(distance0);

            if (this._CellularReturnType !== FastNoiseLite.CellularReturnType.CellValue) {
                distance1 = Math.sqrt(distance1);
            }
        }

        switch (this._CellularReturnType) {
            case FastNoiseLite.CellularReturnType.CellValue:
                return closestHash * (1 / 2147483648.0);
            case FastNoiseLite.CellularReturnType.Distance:
                return distance0 - 1;
            case FastNoiseLite.CellularReturnType.Distance2:
                return distance1 - 1;
            case FastNoiseLite.CellularReturnType.Distance2Add:
                return (distance1 + distance0) * 0.5 - 1;
            case FastNoiseLite.CellularReturnType.Distance2Sub:
                return distance1 - distance0 - 1;
            case FastNoiseLite.CellularReturnType.Distance2Mul:
                return distance1 * distance0 * 0.5 - 1;
            case FastNoiseLite.CellularReturnType.Distance2Div:
                return distance0 / distance1 - 1;
            default:
                return 0;
        }

    }

    /**
     * @private
     * @param {number} seed
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @returns {number}
     */
    _SingleCellularR3 (seed, x, y, z) {
        let xr = Math.round(x);
        let yr = Math.round(y);
        let zr = Math.round(z);

        let distance0 = Number.MAX_VALUE;
        let distance1 = Number.MAX_VALUE;
        let closestHash = 0;

        let cellularJitter = 0.39614353 * this._CellularJitterModifier;

        let xPrimed = (xr - 1) * this._PrimeX;
        let yPrimedBase = (yr - 1) * this._PrimeY;
        let zPrimedBase = (zr - 1) * this._PrimeZ;

        switch (this._CellularDistanceFunction) {
            case FastNoiseLite.CellularDistanceFunction.Euclidean:
            case FastNoiseLite.CellularDistanceFunction.EuclideanSq:
                for (let xi = xr - 1; xi <= xr + 1; xi++) {
                    let yPrimed = yPrimedBase;

                    for (let yi = yr - 1; yi <= yr + 1; yi++) {
                        let zPrimed = zPrimedBase;

                        for (let zi = zr - 1; zi <= zr + 1; zi++) {
                            let hash = this._HashR3(seed, xPrimed, yPrimed, zPrimed);
                            let idx = hash & (255 << 2);

                            let vecX = xi - x + this._RandVecs3D[idx] * cellularJitter;
                            let vecY = yi - y + this._RandVecs3D[idx | 1] * cellularJitter;
                            let vecZ = zi - z + this._RandVecs3D[idx | 2] * cellularJitter;

                            let newDistance = vecX * vecX + vecY * vecY + vecZ * vecZ;

                            distance1 = Math.max(Math.min(distance1, newDistance), distance0);
                            if (newDistance < distance0) {
                                distance0 = newDistance;
                                closestHash = hash;
                            }
                            zPrimed += this._PrimeZ;
                        }
                        yPrimed += this._PrimeY;
                    }
                    xPrimed += this._PrimeX;
                }
                break;
            case FastNoiseLite.CellularDistanceFunction.Manhattan:
                for (let xi = xr - 1; xi <= xr + 1; xi++) {
                    let yPrimed = yPrimedBase;

                    for (let yi = yr - 1; yi <= yr + 1; yi++) {
                        let zPrimed = zPrimedBase;

                        for (let zi = zr - 1; zi <= zr + 1; zi++) {
                            let hash = this._HashR3(seed, xPrimed, yPrimed, zPrimed);
                            let idx = hash & (255 << 2);

                            let vecX = xi - x + this._RandVecs3D[idx] * cellularJitter;
                            let vecY = yi - y + this._RandVecs3D[idx | 1] * cellularJitter;
                            let vecZ = zi - z + this._RandVecs3D[idx | 2] * cellularJitter;

                            let newDistance = Math.abs(vecX) + Math.abs(vecY) + Math.abs(vecZ);

                            distance1 = Math.max(Math.min(distance1, newDistance), distance0);
                            if (newDistance < distance0) {
                                distance0 = newDistance;
                                closestHash = hash;
                            }
                            zPrimed += this._PrimeZ;
                        }
                        yPrimed += this._PrimeY;
                    }
                    xPrimed += this._PrimeX;
                }
                break;
            case FastNoiseLite.CellularDistanceFunction.Hybrid:
                for (let xi = xr - 1; xi <= xr + 1; xi++) {
                    let yPrimed = yPrimedBase;

                    for (let yi = yr - 1; yi <= yr + 1; yi++) {
                        let zPrimed = zPrimedBase;

                        for (let zi = zr - 1; zi <= zr + 1; zi++) {
                            let hash = this._HashR3(seed, xPrimed, yPrimed, zPrimed);
                            let idx = hash & (255 << 2);

                            let vecX = xi - x + this._RandVecs3D[idx] * cellularJitter;
                            let vecY = yi - y + this._RandVecs3D[idx | 1] * cellularJitter;
                            let vecZ = zi - z + this._RandVecs3D[idx | 2] * cellularJitter;

                            let newDistance =
                                Math.abs(vecX) +
                                Math.abs(vecY) +
                                Math.abs(vecZ) +
                                (vecX * vecX + vecY * vecY + vecZ * vecZ);

                            distance1 = Math.max(Math.min(distance1, newDistance), distance0);
                            if (newDistance < distance0) {
                                distance0 = newDistance;
                                closestHash = hash;
                            }
                            zPrimed += this._PrimeZ;
                        }
                        yPrimed += this._PrimeY;
                    }
                    xPrimed += this._PrimeX;
                }
                break;
            default:
                break;
        }

        if (
            this._CellularDistanceFunction === FastNoiseLite.CellularDistanceFunction.Euclidean &&
            this._CellularReturnType !== FastNoiseLite.CellularReturnType.CellValue
        ) {
            distance0 = Math.sqrt(distance0);

            if (this._CellularReturnType !== FastNoiseLite.CellularReturnType.CellValue) {
                distance1 = Math.sqrt(distance1);
            }
        }

        switch (this._CellularReturnType) {
            case FastNoiseLite.CellularReturnType.CellValue:
                return closestHash * (1 / 2147483648.0);
            case FastNoiseLite.CellularReturnType.Distance:
                return distance0 - 1;
            case FastNoiseLite.CellularReturnType.Distance2:
                return distance1 - 1;
            case FastNoiseLite.CellularReturnType.Distance2Add:
                return (distance1 + distance0) * 0.5 - 1;
            case FastNoiseLite.CellularReturnType.Distance2Sub:
                return distance1 - distance0 - 1;
            case FastNoiseLite.CellularReturnType.Distance2Mul:
                return distance1 * distance0 * 0.5 - 1;
            case FastNoiseLite.CellularReturnType.Distance2Div:
                return distance0 / distance1 - 1;
            default:
                return 0;
        }
    }

    /**
     * @private
     * @param {number} seed
     * @param {number} x
     * @param {number} y
     * @returns {number}
     */
    _SinglePerlinR2(seed, x, y) {
        let x0 = Math.floor(x);
        let y0 = Math.floor(y);

        let xd0 = x - x0;
        let yd0 = y - y0;
        let xd1 = xd0 - 1;
        let yd1 = yd0 - 1;

        let xs = FastNoiseLite._InterpQuintic(xd0);
        let ys = FastNoiseLite._InterpQuintic(yd0);

        x0 = Math.imul(x0, this._PrimeX);
        y0 = Math.imul(y0, this._PrimeY);
        let x1 = x0 + this._PrimeX;
        let y1 = y0 + this._PrimeY;

        let xf0 = FastNoiseLite._Lerp(
            this._GradCoordR2(seed, x0, y0, xd0, yd0),
            this._GradCoordR2(seed, x1, y0, xd1, yd0),
            xs
        );
        let xf1 = FastNoiseLite._Lerp(
            this._GradCoordR2(seed, x0, y1, xd0, yd1),
            this._GradCoordR2(seed, x1, y1, xd1, yd1),
            xs
        );

        return FastNoiseLite._Lerp(xf0, xf1, ys) * 1.4247691104677813;
    }

    /**
     * @private
     * @param {number} seed
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @returns {number}
     */
    _SinglePerlinR3 (seed, x, y, z) {
        let x0 = Math.floor(x);
        let y0 = Math.floor(y);
        let z0 = Math.floor(z);

        let xd0 = x - x0;
        let yd0 = y - y0;
        let zd0 = z - z0;
        let xd1 = xd0 - 1;
        let yd1 = yd0 - 1;
        let zd1 = zd0 - 1;

        let xs = FastNoiseLite._InterpQuintic(xd0);
        let ys = FastNoiseLite._InterpQuintic(yd0);
        let zs = FastNoiseLite._InterpQuintic(zd0);

        x0 = Math.imul(x0, this._PrimeX);
        y0 = Math.imul(y0, this._PrimeY);
        z0 = Math.imul(z0, this._PrimeZ);
        let x1 = x0 + this._PrimeX;
        let y1 = y0 + this._PrimeY;
        let z1 = z0 + this._PrimeZ;

        let xf00 = FastNoiseLite._Lerp(
            this._GradCoordR3(seed, x0, y0, z0, xd0, yd0, zd0),
            this._GradCoordR3(seed, x1, y0, z0, xd1, yd0, zd0),
            xs
        );
        let xf10 = FastNoiseLite._Lerp(
            this._GradCoordR3(seed, x0, y1, z0, xd0, yd1, zd0),
            this._GradCoordR3(seed, x1, y1, z0, xd1, yd1, zd0),
            xs
        );
        let xf01 = FastNoiseLite._Lerp(
            this._GradCoordR3(seed, x0, y0, z1, xd0, yd0, zd1),
            this._GradCoordR3(seed, x1, y0, z1, xd1, yd0, zd1),
            xs
        );
        let xf11 = FastNoiseLite._Lerp(
            this._GradCoordR3(seed, x0, y1, z1, xd0, yd1, zd1),
            this._GradCoordR3(seed, x1, y1, z1, xd1, yd1, zd1),
            xs
        );

        let yf0 = FastNoiseLite._Lerp(xf00, xf10, ys);
        let yf1 = FastNoiseLite._Lerp(xf01, xf11, ys);

        return FastNoiseLite._Lerp(yf0, yf1, zs) * 0.964921414852142333984375;
    }

    /**
     * @private
     * @param {number} seed
     * @param {number} x
     * @param {number} y
     * @returns {number}
     */
    _SingleValueCubicR2(seed, x, y) {
        let x1 = Math.floor(x);
        let y1 = Math.floor(y);

        let xs = x - x1;
        let ys = y - y1;

        x1 = Math.imul(x1, this._PrimeX);
        y1 = Math.imul(y1, this._PrimeY);
        let x0 = x1 - this._PrimeX;
        let y0 = y1 - this._PrimeY;
        let x2 = x1 + this._PrimeX;
        let y2 = y1 + this._PrimeY;
        let x3 = x1 + (this._PrimeX << 1);
        let y3 = y1 + (this._PrimeY << 1);

        return (
            FastNoiseLite._CubicLerp(
                FastNoiseLite._CubicLerp(
                    this._ValCoordR2(seed, x0, y0),
                    this._ValCoordR2(seed, x1, y0),
                    this._ValCoordR2(seed, x2, y0),
                    this._ValCoordR2(seed, x3, y0),
                    xs
                ),
                FastNoiseLite._CubicLerp(
                    this._ValCoordR2(seed, x0, y1),
                    this._ValCoordR2(seed, x1, y1),
                    this._ValCoordR2(seed, x2, y1),
                    this._ValCoordR2(seed, x3, y1),
                    xs
                ),
                FastNoiseLite._CubicLerp(
                    this._ValCoordR2(seed, x0, y2),
                    this._ValCoordR2(seed, x1, y2),
                    this._ValCoordR2(seed, x2, y2),
                    this._ValCoordR2(seed, x3, y2),
                    xs
                ),
                FastNoiseLite._CubicLerp(
                    this._ValCoordR2(seed, x0, y3),
                    this._ValCoordR2(seed, x1, y3),
                    this._ValCoordR2(seed, x2, y3),
                    this._ValCoordR2(seed, x3, y3),
                    xs
                ),
                ys
            ) *
            (1 / (1.5 * 1.5))
        );
    }

    /**
     * @private
     * @param {number} seed
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @returns {number}
     */
    _SingleValueCubicR3(seed, x, y, z) {
        let x1 = Math.floor(x);
        let y1 = Math.floor(y);
        let z1 = Math.floor(z);

        let xs = x - x1;
        let ys = y - y1;
        let zs = z - z1;

        x1 = Math.imul(x1, this._PrimeX);
        y1 = Math.imul(y1, this._PrimeY);
        z1 = Math.imul(z1, this._PrimeZ);

        let x0 = x1 - this._PrimeX;
        let y0 = y1 - this._PrimeY;
        let z0 = z1 - this._PrimeZ;
        let x2 = x1 + this._PrimeX;
        let y2 = y1 + this._PrimeY;
        let z2 = z1 + this._PrimeZ;
        let x3 = x1 + (this._PrimeX << 1);
        let y3 = y1 + (this._PrimeY << 1);
        let z3 = z1 + (this._PrimeZ << 1);

        return (
            FastNoiseLite._CubicLerp(
                FastNoiseLite._CubicLerp(
                    FastNoiseLite._CubicLerp(
                        this._ValCoordR3(seed, x0, y0, z0),
                        this._ValCoordR3(seed, x1, y0, z0),
                        this._ValCoordR3(seed, x2, y0, z0),
                        this._ValCoordR3(seed, x3, y0, z0),
                        xs
                    ),
                    FastNoiseLite._CubicLerp(
                        this._ValCoordR3(seed, x0, y1, z0),
                        this._ValCoordR3(seed, x1, y1, z0),
                        this._ValCoordR3(seed, x2, y1, z0),
                        this._ValCoordR3(seed, x3, y1, z0),
                        xs
                    ),
                    FastNoiseLite._CubicLerp(
                        this._ValCoordR3(seed, x0, y2, z0),
                        this._ValCoordR3(seed, x1, y2, z0),
                        this._ValCoordR3(seed, x2, y2, z0),
                        this._ValCoordR3(seed, x3, y2, z0),
                        xs
                    ),
                    FastNoiseLite._CubicLerp(
                        this._ValCoordR3(seed, x0, y3, z0),
                        this._ValCoordR3(seed, x1, y3, z0),
                        this._ValCoordR3(seed, x2, y3, z0),
                        this._ValCoordR3(seed, x3, y3, z0),
                        xs
                    ),
                    ys
                ),
                FastNoiseLite._CubicLerp(
                    FastNoiseLite._CubicLerp(
                        this._ValCoordR3(seed, x0, y0, z1),
                        this._ValCoordR3(seed, x1, y0, z1),
                        this._ValCoordR3(seed, x2, y0, z1),
                        this._ValCoordR3(seed, x3, y0, z1),
                        xs
                    ),
                    FastNoiseLite._CubicLerp(
                        this._ValCoordR3(seed, x0, y1, z1),
                        this._ValCoordR3(seed, x1, y1, z1),
                        this._ValCoordR3(seed, x2, y1, z1),
                        this._ValCoordR3(seed, x3, y1, z1),
                        xs
                    ),
                    FastNoiseLite._CubicLerp(
                        this._ValCoordR3(seed, x0, y2, z1),
                        this._ValCoordR3(seed, x1, y2, z1),
                        this._ValCoordR3(seed, x2, y2, z1),
                        this._ValCoordR3(seed, x3, y2, z1),
                        xs
                    ),
                    FastNoiseLite._CubicLerp(
                        this._ValCoordR3(seed, x0, y3, z1),
                        this._ValCoordR3(seed, x1, y3, z1),
                        this._ValCoordR3(seed, x2, y3, z1),
                        this._ValCoordR3(seed, x3, y3, z1),
                        xs
                    ),
                    ys
                ),
                FastNoiseLite._CubicLerp(
                    FastNoiseLite._CubicLerp(
                        this._ValCoordR3(seed, x0, y0, z2),
                        this._ValCoordR3(seed, x1, y0, z2),
                        this._ValCoordR3(seed, x2, y0, z2),
                        this._ValCoordR3(seed, x3, y0, z2),
                        xs
                    ),
                    FastNoiseLite._CubicLerp(
                        this._ValCoordR3(seed, x0, y1, z2),
                        this._ValCoordR3(seed, x1, y1, z2),
                        this._ValCoordR3(seed, x2, y1, z2),
                        this._ValCoordR3(seed, x3, y1, z2),
                        xs
                    ),
                    FastNoiseLite._CubicLerp(
                        this._ValCoordR3(seed, x0, y2, z2),
                        this._ValCoordR3(seed, x1, y2, z2),
                        this._ValCoordR3(seed, x2, y2, z2),
                        this._ValCoordR3(seed, x3, y2, z2),
                        xs
                    ),
                    FastNoiseLite._CubicLerp(
                        this._ValCoordR3(seed, x0, y3, z2),
                        this._ValCoordR3(seed, x1, y3, z2),
                        this._ValCoordR3(seed, x2, y3, z2),
                        this._ValCoordR3(seed, x3, y3, z2),
                        xs
                    ),
                    ys
                ),
                FastNoiseLite._CubicLerp(
                    FastNoiseLite._CubicLerp(
                        this._ValCoordR3(seed, x0, y0, z3),
                        this._ValCoordR3(seed, x1, y0, z3),
                        this._ValCoordR3(seed, x2, y0, z3),
                        this._ValCoordR3(seed, x3, y0, z3),
                        xs
                    ),
                    FastNoiseLite._CubicLerp(
                        this._ValCoordR3(seed, x0, y1, z3),
                        this._ValCoordR3(seed, x1, y1, z3),
                        this._ValCoordR3(seed, x2, y1, z3),
                        this._ValCoordR3(seed, x3, y1, z3),
                        xs
                    ),
                    FastNoiseLite._CubicLerp(
                        this._ValCoordR3(seed, x0, y2, z3),
                        this._ValCoordR3(seed, x1, y2, z3),
                        this._ValCoordR3(seed, x2, y2, z3),
                        this._ValCoordR3(seed, x3, y2, z3),
                        xs
                    ),
                    FastNoiseLite._CubicLerp(
                        this._ValCoordR3(seed, x0, y3, z3),
                        this._ValCoordR3(seed, x1, y3, z3),
                        this._ValCoordR3(seed, x2, y3, z3),
                        this._ValCoordR3(seed, x3, y3, z3),
                        xs
                    ),
                    ys
                ),
                zs
            ) *
            (1 / (1.5 * 1.5 * 1.5))
        );
    }

    /**
     * @private
     * @param {number} seed
     * @param {number} x
     * @param {number} y
     * @returns {number}
     */
    _SingleValueR2(seed, x, y) {
        let x0 = Math.floor(x);
        let y0 = Math.floor(y);

        let xs = FastNoiseLite._InterpHermite(x - x0);
        let ys = FastNoiseLite._InterpHermite(y - y0);

        x0 = Math.imul(x0, this._PrimeX);
        y0 = Math.imul(y0, this._PrimeY);
        let x1 = x0 + this._PrimeX;
        let y1 = y0 + this._PrimeY;

        let xf0 = FastNoiseLite._Lerp(this._ValCoordR2(seed, x0, y0), this._ValCoordR2(seed, x1, y0), xs);
        let xf1 = FastNoiseLite._Lerp(this._ValCoordR2(seed, x0, y1), this._ValCoordR2(seed, x1, y1), xs);

        return FastNoiseLite._Lerp(xf0, xf1, ys);
    }

    /**
     * @private
     * @param {number} seed
     * @param {number} x
     * @param {number} y
     * @param {number} z
     * @returns {number}
     */
    _SingleValueR3(seed, x, y, z) {
        let x0 = Math.floor(x);
        let y0 = Math.floor(y);
        let z0 = Math.floor(z);

        let xs = FastNoiseLite._InterpHermite(x - x0);
        let ys = FastNoiseLite._InterpHermite(y - y0);
        let zs = FastNoiseLite._InterpHermite(z - z0);

        x0 = Math.imul(x0, this._PrimeX);
        y0 = Math.imul(y0, this._PrimeY);
        z0 = Math.imul(z0, this._PrimeZ);
        let x1 = x0 + this._PrimeX;
        let y1 = y0 + this._PrimeY;
        let z1 = z0 + this._PrimeZ;

        let xf00 = FastNoiseLite._Lerp(
            this._ValCoordR3(seed, x0, y0, z0),
            this._ValCoordR3(seed, x1, y0, z0),
            xs
        );
        let xf10 = FastNoiseLite._Lerp(
            this._ValCoordR3(seed, x0, y1, z0),
            this._ValCoordR3(seed, x1, y1, z0),
            xs
        );
        let xf01 = FastNoiseLite._Lerp(
            this._ValCoordR3(seed, x0, y0, z1),
            this._ValCoordR3(seed, x1, y0, z1),
            xs
        );
        let xf11 = FastNoiseLite._Lerp(
            this._ValCoordR3(seed, x0, y1, z1),
            this._ValCoordR3(seed, x1, y1, z1),
            xs
        );

        let yf0 = FastNoiseLite._Lerp(xf00, xf10, ys);
        let yf1 = FastNoiseLite._Lerp(xf01, xf11, ys);

        return FastNoiseLite._Lerp(yf0, yf1, zs);
    }

    /**
     * @private
     */
    _DoSingleDomainWarp() {
        /**
         *
         * @param {number} seed
         * @param {number} amp
         * @param {number} freq
         * @param {Vector2} coord
         * @param {number} x
         * @param {number} y
         */
        let R2 = (seed, amp, freq, coord, x, y) => {
            switch (this._DomainWarpType) {
                case FastNoiseLite.DomainWarpType.OpenSimplex2:
                    this._SingleDomainWarpOpenSimplex2Gradient(
                        seed,
                        amp * 38.283687591552734375,
                        freq,
                        coord,
                        false,
                        x,
                        y
                    );
                    break;
                case FastNoiseLite.DomainWarpType.OpenSimplex2Reduced:
                    this._SingleDomainWarpOpenSimplex2Gradient(
                        seed,
                        amp * 16.0,
                        freq,
                        coord,
                        true,
                        x,
                        y
                    );
                    break;
                case FastNoiseLite.DomainWarpType.BasicGrid:
                    this._SingleDomainWarpBasicGrid(seed, amp, freq, coord, x, y);
                    break;
            }
        };

        /**
         *
         * @param {number} seed
         * @param {number} amp
         * @param {number} freq
         * @param {Vector3} coord
         * @param {number} x
         * @param {number} y
         * @param {number} z
         */
        let R3 = (seed, amp, freq, coord, x, y, z) => {
            switch (this._DomainWarpType) {
                case FastNoiseLite.DomainWarpType.OpenSimplex2:
                    this._SingleDomainWarpOpenSimplex2Gradient(
                        seed,
                        amp * 32.69428253173828125,
                        freq,
                        coord,
                        false,
                        x,
                        y,
                        z
                    );
                    break;
                case FastNoiseLite.DomainWarpType.OpenSimplex2Reduced:
                    this._SingleDomainWarpOpenSimplex2Gradient(
                        seed,
                        amp * 7.71604938271605,
                        freq,
                        coord,
                        true,
                        x,
                        y,
                        z
                    );
                    break;
                case FastNoiseLite.DomainWarpType.BasicGrid:
                    this._SingleDomainWarpBasicGrid(seed, amp, freq, coord, x, y, z);
                    break;
            }
        };

        if (arguments.length === 6 && arguments[3] instanceof Vector2) {
            return R2(arguments[0], arguments[1], arguments[2], arguments[3], arguments[4], arguments[5]);
        }

        if (arguments.length === 7 && arguments[3] instanceof Vector3) {
            return R3(
                arguments[0],
                arguments[1],
                arguments[2],
                arguments[3],
                arguments[4],
                arguments[5],
                arguments[6]
            );
        }
    }

    /**
     * @private
     */
    _DomainWarpSingle() {
        /**
         *
         * @param {Vector2} coord
         */
        let R2 = coord => {
            let seed = this._Seed;
            let amp = this._DomainWarpAmp * this._FractalBounding;
            let freq = this._Frequency;

            let xs = coord.x;
            let ys = coord.y;
            switch (this._DomainWarpType) {
                case FastNoiseLite.DomainWarpType.OpenSimplex2:
                case FastNoiseLite.DomainWarpType.OpenSimplex2Reduced:
                    const SQRT3 = 1.7320508075688772935274463415059;
                    const F2 = 0.5 * (SQRT3 - 1);
                    let t = (xs + ys) * F2;
                    xs += t;
                    ys += t;
                    break;
                default:
                    break;
            }

            this._DoSingleDomainWarp(seed, amp, freq, coord, xs, ys);
        };

        /**
         *
         * @param {Vector3} coord
         */
        let R3 = coord => {
            let seed = this._Seed;
            let amp = this._DomainWarpAmp * this._FractalBounding;
            let freq = this._Frequency;

            let xs = coord.x;
            let ys = coord.y;
            let zs = coord.z;
            switch (this._WarpTransformType3D) {
                case FastNoiseLite.TransformType3D.ImproveXYPlanes:
                {
                    let xy = xs + ys;
                    let s2 = xy * -0.211324865405187;
                    zs *= 0.577350269189626;
                    xs += s2 - zs;
                    ys = ys + s2 - zs;
                    zs += xy * 0.577350269189626;
                }
                    break;

                case FastNoiseLite.TransformType3D.ImproveXZPlanes:
                {
                    let xz = xs + zs;
                    let s2 = xz * -0.211324865405187;
                    ys *= 0.577350269189626;
                    xs += s2 - ys;
                    zs += s2 - ys;
                    ys += xz * 0.577350269189626;
                }
                    break;
                case FastNoiseLite.TransformType3D.DefaultOpenSimplex2:
                    const R3 = 2.0 / 3.0;
                    let r = (xs + ys + zs) * R3; // Rotation, not skew
                    xs = r - xs;
                    ys = r - ys;
                    zs = r - zs;
                    break;
                default:
                    break;
            }

            this._DoSingleDomainWarp(seed, amp, freq, coord, xs, ys, zs);
        };

        if (arguments.length === 1 && arguments[0] instanceof Vector2) {
            return R2(arguments[0]);
        }

        if (arguments.length === 1 && arguments[0] instanceof Vector3) {
            return R3(arguments[0]);
        }
    }

    _DomainWarpFractalProgressive() {
        /**
         *
         * @param {Vector2} coord
         */
        let R2 = coord => {
            let seed = this._Seed;
            let amp = this._DomainWarpAmp * this._FractalBounding;
            let freq = this._Frequency;

            for (let i = 0; i < this._Octaves; i++) {
                let xs = coord.x;
                let ys = coord.y;
                switch (this._DomainWarpType) {
                    case FastNoiseLite.DomainWarpType.OpenSimplex2:
                    case FastNoiseLite.DomainWarpType.OpenSimplex2Reduced:
                        const SQRT3 = 1.7320508075688772935274463415059;
                        const F2 = 0.5 * (SQRT3 - 1);
                        let t = (xs + ys) * F2;
                        xs += t;
                        ys += t;
                        break;
                    default:
                        break;
                }

                this._DoSingleDomainWarp(seed, amp, freq, coord, xs, ys);

                seed++;
                amp *= this._Gain;
                freq *= this._Lacunarity;
            }
        };

        /**
         *
         * @param {Vector3} coord
         */
        let R3 = coord => {
            let seed = this._Seed;
            let amp = this._DomainWarpAmp * this._FractalBounding;
            let freq = this._Frequency;

            for (let i = 0; i < this._Octaves; i++) {
                let xs = coord.x;
                let ys = coord.y;
                let zs = coord.z;
                switch (this._WarpTransformType3D) {
                    case FastNoiseLite.TransformType3D.ImproveXYPlanes:
                    {
                        let xy = xs + ys;
                        let s2 = xy * -0.211324865405187;
                        zs *= 0.577350269189626;
                        xs += s2 - zs;
                        ys = ys + s2 - zs;
                        zs += xy * 0.577350269189626;
                    }
                        break;
                    case FastNoiseLite.TransformType3D.ImproveXZPlanes:
                    {
                        let xz = xs + zs;
                        let s2 = xz * -0.211324865405187;
                        ys *= 0.577350269189626;
                        xs += s2 - ys;
                        zs += s2 - ys;
                        ys += xz * 0.577350269189626;
                    }
                        break;
                    case FastNoiseLite.TransformType3D.DefaultOpenSimplex2:
                    {
                        const R3 = 2.0 / 3.0;
                        let r = (xs + ys + zs) * R3; // Rotation, not skew
                        xs = r - xs;
                        ys = r - ys;
                        zs = r - zs;
                    }
                        break;
                    default:
                        break;
                }

                this._DoSingleDomainWarp(seed, amp, freq, coord, xs, ys, zs);

                seed++;
                amp *= this._Gain;
                freq *= this._Lacunarity;
            }
        };

        if (arguments.length === 1 && arguments[0] instanceof Vector2) {
            return R2(arguments[0]);
        }

        if (arguments.length === 1 && arguments[0] instanceof Vector3) {
            return R3(arguments[0]);
        }
    }

    /**
     * @private
     */
    _DomainWarpFractalIndependent() {
        /**
         *
         * @param {Vector2} coord
         */
        let R2 = coord => {
            let xs = coord.x;
            let ys = coord.y;
            switch (this._DomainWarpType) {
                case FastNoiseLite.DomainWarpType.OpenSimplex2:
                case FastNoiseLite.DomainWarpType.OpenSimplex2Reduced:
                    const SQRT3 = 1.7320508075688772935274463415059;
                    const F2 = 0.5 * (SQRT3 - 1);
                    let t = (xs + ys) * F2;
                    xs += t;
                    ys += t;
                    break;
                default:
                    break;
            }
            let seed = this._Seed;
            let amp = this._DomainWarpAmp * this._FractalBounding;
            let freq = this._Frequency;

            for (let i = 0; i < this._Octaves; i++) {
                this._DoSingleDomainWarp(seed, amp, freq, coord, xs, ys);

                seed++;
                amp *= this._Gain;
                freq *= this._Lacunarity;
            }
        };

        /**
         *
         * @param {Vector3} coord
         */
        let R3 = coord => {
            let xs = coord.x;
            let ys = coord.y;
            let zs = coord.z;
            switch (this._WarpTransformType3D) {
                case FastNoiseLite.TransformType3D.ImproveXYPlanes:
                {
                    let xy = xs + ys;
                    let s2 = xy * -0.211324865405187;
                    zs *= 0.577350269189626;
                    xs += s2 - zs;
                    ys = ys + s2 - zs;
                    zs += xy * 0.577350269189626;
                }
                    break;
                case FastNoiseLite.TransformType3D.ImproveXZPlanes:
                {
                    let xz = xs + zs;
                    let s2 = xz * -0.211324865405187;
                    ys *= 0.577350269189626;
                    xs += s2 - ys;
                    zs += s2 - ys;
                    ys += xz * 0.577350269189626;
                }
                    break;
                case FastNoiseLite.TransformType3D.DefaultOpenSimplex2:
                {
                    const R3 = 2.0 / 3.0;
                    let r = (xs + ys + zs) * R3; // Rotation, not skew
                    xs = r - xs;
                    ys = r - ys;
                    zs = r - zs;
                }
                    break;
                default:
                    break;
            }

            let seed = this._Seed;
            let amp = this._DomainWarpAmp * this._FractalBounding;
            let freq = this._Frequency;
            for (let i = 0; i < this._Octaves; i++) {
                this._DoSingleDomainWarp(seed, amp, freq, coord, xs, ys, zs);

                seed++;
                amp *= this._Gain;
                freq *= this._Lacunarity;
            }
        };

        if (arguments.length === 1 && arguments[0] instanceof Vector2) {
            return R2(arguments[0]);
        }

        if (arguments.length === 1 && arguments[0] instanceof Vector3) {
            return R3(arguments[0]);
        }
    }

    /**
     * @private
     */
    _SingleDomainWarpBasicGrid() {
        /**
         *
         * @param {number} seed
         * @param {number} warpAmp
         * @param {number} frequency
         * @param {Vector2} coord
         * @param {number} x
         * @param {number} y
         */

        let R2 = (seed, warpAmp, frequency, coord, x, y) => {
            let xf = x * frequency;
            let yf = y * frequency;

            let x0 = Math.floor(xf);
            let y0 = Math.floor(yf);

            let xs = FastNoiseLite._InterpHermite(xf - x0);
            let ys = FastNoiseLite._InterpHermite(yf - y0);

            x0 = Math.imul(x0, this._PrimeX);
            y0 = Math.imul(y0, this._PrimeY);
            let x1 = x0 + this._PrimeX;
            let y1 = y0 + this._PrimeY;

            let hash0 = this._HashR2(seed, x0, y0) & (255 << 1);
            let hash1 = this._HashR2(seed, x1, y0) & (255 << 1);

            let lx0x = FastNoiseLite._Lerp(this._RandVecs2D[hash0], this._RandVecs2D[hash1], xs);
            let ly0x = FastNoiseLite._Lerp(this._RandVecs2D[hash0 | 1], this._RandVecs2D[hash1 | 1], xs);

            hash0 = this._HashR2(seed, x0, y1) & (255 << 1);
            hash1 = this._HashR2(seed, x1, y1) & (255 << 1);

            let lx1x = FastNoiseLite._Lerp(this._RandVecs2D[hash0], this._RandVecs2D[hash1], xs);
            let ly1x = FastNoiseLite._Lerp(this._RandVecs2D[hash0 | 1], this._RandVecs2D[hash1 | 1], xs);

            coord.x += FastNoiseLite._Lerp(lx0x, lx1x, ys) * warpAmp;
            coord.y += FastNoiseLite._Lerp(ly0x, ly1x, ys) * warpAmp;
        };

        /**
         *
         * @param {number} seed
         * @param {number} warpAmp
         * @param {number} frequency
         * @param {Vector3} coord
         * @param {number} x
         * @param {number} y
         * @param {number} z
         */
        let R3 = (seed, warpAmp, frequency, coord, x, y, z) => {
            let xf = x * frequency;
            let yf = y * frequency;
            let zf = z * frequency;

            let x0 = Math.floor(xf);
            let y0 = Math.floor(yf);
            let z0 = Math.floor(zf);

            let xs = FastNoiseLite._InterpHermite(xf - x0);
            let ys = FastNoiseLite._InterpHermite(yf - y0);
            let zs = FastNoiseLite._InterpHermite(zf - z0);

            x0 = Math.imul(x0, this._PrimeX);
            y0 = Math.imul(y0, this._PrimeY);
            z0 = Math.imul(z0, this._PrimeZ);
            let x1 = x0 + this._PrimeX;
            let y1 = y0 + this._PrimeY;
            let z1 = z0 + this._PrimeZ;

            let hash0 = this._HashR3(seed, x0, y0, z0) & (255 << 2);
            let hash1 = this._HashR3(seed, x1, y0, z0) & (255 << 2);

            let lx0x = FastNoiseLite._Lerp(this._RandVecs3D[hash0], this._RandVecs3D[hash1], xs);
            let ly0x = FastNoiseLite._Lerp(this._RandVecs3D[hash0 | 1], this._RandVecs3D[hash1 | 1], xs);
            let lz0x = FastNoiseLite._Lerp(this._RandVecs3D[hash0 | 2], this._RandVecs3D[hash1 | 2], xs);

            hash0 = this._HashR3(seed, x0, y1, z0) & (255 << 2);
            hash1 = this._HashR3(seed, x1, y1, z0) & (255 << 2);

            let lx1x = FastNoiseLite._Lerp(this._RandVecs3D[hash0], this._RandVecs3D[hash1], xs);
            let ly1x = FastNoiseLite._Lerp(this._RandVecs3D[hash0 | 1], this._RandVecs3D[hash1 | 1], xs);
            let lz1x = FastNoiseLite._Lerp(this._RandVecs3D[hash0 | 2], this._RandVecs3D[hash1 | 2], xs);

            let lx0y = FastNoiseLite._Lerp(lx0x, lx1x, ys);
            let ly0y = FastNoiseLite._Lerp(ly0x, ly1x, ys);
            let lz0y = FastNoiseLite._Lerp(lz0x, lz1x, ys);

            hash0 = this._HashR3(seed, x0, y0, z1) & (255 << 2);
            hash1 = this._HashR3(seed, x1, y0, z1) & (255 << 2);

            lx0x = FastNoiseLite._Lerp(this._RandVecs3D[hash0], this._RandVecs3D[hash1], xs);
            ly0x = FastNoiseLite._Lerp(this._RandVecs3D[hash0 | 1], this._RandVecs3D[hash1 | 1], xs);
            lz0x = FastNoiseLite._Lerp(this._RandVecs3D[hash0 | 2], this._RandVecs3D[hash1 | 2], xs);

            hash0 = this._HashR3(seed, x0, y1, z1) & (255 << 2);
            hash1 = this._HashR3(seed, x1, y1, z1) & (255 << 2);

            lx1x = FastNoiseLite._Lerp(this._RandVecs3D[hash0], this._RandVecs3D[hash1], xs);
            ly1x = FastNoiseLite._Lerp(this._RandVecs3D[hash0 | 1], this._RandVecs3D[hash1 | 1], xs);
            lz1x = FastNoiseLite._Lerp(this._RandVecs3D[hash0 | 2], this._RandVecs3D[hash1 | 2], xs);

            coord.x += FastNoiseLite._Lerp(lx0y, FastNoiseLite._Lerp(lx0x, lx1x, ys), zs) * warpAmp;
            coord.y += FastNoiseLite._Lerp(ly0y, FastNoiseLite._Lerp(ly0x, ly1x, ys), zs) * warpAmp;
            coord.z += FastNoiseLite._Lerp(lz0y, FastNoiseLite._Lerp(lz0x, lz1x, ys), zs) * warpAmp;
        };

        if (arguments.length === 6 && arguments[3] instanceof Vector2) {
            R2(arguments[0], arguments[1], arguments[2], arguments[3], arguments[4], arguments[5]);
        }

        if (arguments.length === 7 && arguments[3] instanceof Vector3) {
            R3(
                arguments[0],
                arguments[1],
                arguments[2],
                arguments[3],
                arguments[4],
                arguments[5],
                arguments[6]
            );
        }
    }

    /**
     * @private
     */
    _SingleDomainWarpOpenSimplex2Gradient() {
        /**
         *
         * @param {number} seed
         * @param {number} warpAmp
         * @param {number} frequency
         * @param {Vector2} coord
         * @param {boolean} outGradOnly
         * @param {number} x
         * @param {number} y
         */
        let R2 = (seed, warpAmp, frequency, coord, outGradOnly, x, y) => {
            const SQRT3 = 1.7320508075688772935274463415059;
            const G2 = (3 - SQRT3) / 6;

            x *= frequency;
            y *= frequency;

            let i = Math.floor(x);
            let j = Math.floor(y);
            let xi = x - i;
            let yi = y - j;

            let t = (xi + yi) * G2;
            let x0 = xi - t;
            let y0 = yi - t;

            i = Math.imul(i, this._PrimeX);
            j = Math.imul(j, this._PrimeY);

            let vx, vy;
            vx = vy = 0;

            let a = 0.5 - x0 * x0 - y0 * y0;
            if (a > 0) {
                let aaaa = a * a * (a * a);
                let xo, yo;
                if (outGradOnly) {
                    let hash = this._HashR2(seed, i, j) & (255 << 1);
                    xo = this._RandVecs2D[hash];
                    yo = this._RandVecs2D[hash | 1];
                } else {
                    let hash = this._HashR2(seed, i, j);
                    let index1 = hash & (127 << 1);
                    let index2 = (hash >> 7) & (255 << 1);
                    let xg = this._Gradients2D[index1];
                    let yg = this._Gradients2D[index1 | 1];
                    let value = x0 * xg + y0 * yg;
                    let xgo = this._RandVecs2D[index2];
                    let ygo = this._RandVecs2D[index2 | 1];
                    xo = value * xgo;
                    yo = value * ygo;
                }
                vx += aaaa * xo;
                vy += aaaa * yo;
            }

            let c = 2 * (1 - 2 * G2) * (1 / G2 - 2) * t + (-2 * (1 - 2 * G2) * (1 - 2 * G2) + a);
            if (c > 0) {
                let x2 = x0 + (2 * G2 - 1);
                let y2 = y0 + (2 * G2 - 1);
                let cccc = c * c * (c * c);
                let xo, yo;
                if (outGradOnly) {
                    let hash = this._HashR2(seed, i + this._PrimeX, j + this._PrimeY) & (255 << 1);
                    xo = this._RandVecs2D[hash];
                    yo = this._RandVecs2D[hash | 1];
                } else {
                    let hash = this._HashR2(seed, i + this._PrimeX, j + this._PrimeY);
                    let index1 = hash & (127 << 1);
                    let index2 = (hash >> 7) & (255 << 1);
                    let xg = this._Gradients2D[index1];
                    let yg = this._Gradients2D[index1 | 1];
                    let value = x2 * xg + y2 * yg;
                    let xgo = this._RandVecs2D[index2];
                    let ygo = this._RandVecs2D[index2 | 1];
                    xo = value * xgo;
                    yo = value * ygo;
                }
                vx += cccc * xo;
                vy += cccc * yo;
            }

            if (y0 > x0) {
                let x1 = x0 + G2;
                let y1 = y0 + (G2 - 1);
                let b = 0.5 - x1 * x1 - y1 * y1;
                if (b > 0) {
                    let bbbb = b * b * (b * b);
                    let xo, yo;
                    if (outGradOnly) {
                        let hash = this._HashR2(seed, i, j + this._PrimeY) & (255 << 1);
                        xo = this._RandVecs2D[hash];
                        yo = this._RandVecs2D[hash | 1];
                    } else {
                        let hash = this._HashR2(seed, i, j + this._PrimeY);
                        let index1 = hash & (127 << 1);
                        let index2 = (hash >> 7) & (255 << 1);
                        let xg = this._Gradients2D[index1];
                        let yg = this._Gradients2D[index1 | 1];
                        let value = x1 * xg + y1 * yg;
                        let xgo = this._RandVecs2D[index2];
                        let ygo = this._RandVecs2D[index2 | 1];
                        xo = value * xgo;
                        yo = value * ygo;
                    }
                    vx += bbbb * xo;
                    vy += bbbb * yo;
                }
            } else {
                let x1 = x0 + (G2 - 1);
                let y1 = y0 + G2;
                let b = 0.5 - x1 * x1 - y1 * y1;
                if (b > 0) {
                    let bbbb = b * b * (b * b);
                    let xo, yo;
                    if (outGradOnly) {
                        let hash = this._HashR2(seed, i + this._PrimeX, j) & (255 << 1);
                        xo = this._RandVecs2D[hash];
                        yo = this._RandVecs2D[hash | 1];
                    } else {
                        let hash = this._HashR2(seed, i + this._PrimeX, j);
                        let index1 = hash & (127 << 1);
                        let index2 = (hash >> 7) & (255 << 1);
                        let xg = this._Gradients2D[index1];
                        let yg = this._Gradients2D[index1 | 1];
                        let value = x1 * xg + y1 * yg;
                        let xgo = this._RandVecs2D[index2];
                        let ygo = this._RandVecs2D[index2 | 1];
                        xo = value * xgo;
                        yo = value * ygo;
                    }
                    vx += bbbb * xo;
                    vy += bbbb * yo;
                }
            }

            coord.x += vx * warpAmp;
            coord.y += vy * warpAmp;
        };

        /**
         *
         * @param {number} seed
         * @param {number} warpAmp
         * @param {number} frequency
         * @param {Vector3} coord
         * @param {boolean} outGradOnly
         * @param {number} x
         * @param {number} y
         * @param {number} z
         */
        let R3 = (seed, warpAmp, frequency, coord, outGradOnly, x, y, z) => {
            x *= frequency;
            y *= frequency;
            z *= frequency;

            let i = Math.round(x);
            let j = Math.round(y);
            let k = Math.round(z);
            let x0 = x - i;
            let y0 = y - j;
            let z0 = z - k;

            let xNSign = (-x0 - 1.0) | 1;
            let yNSign = (-y0 - 1.0) | 1;
            let zNSign = (-z0 - 1.0) | 1;

            let ax0 = xNSign * -x0;
            let ay0 = yNSign * -y0;
            let az0 = zNSign * -z0;

            i = Math.imul(i, this._PrimeX);
            j = Math.imul(j, this._PrimeY);
            k = Math.imul(k, this._PrimeZ);

            let vx, vy, vz;
            vx = vy = vz = 0;

            let a = 0.6 - x0 * x0 - (y0 * y0 + z0 * z0);
            for (let l = 0; ; l++) {
                if (a > 0) {
                    let aaaa = a * a * (a * a);
                    let xo, yo, zo;
                    if (outGradOnly) {
                        let hash = this._HashR3(seed, i, j, k) & (255 << 2);
                        xo = this._RandVecs3D[hash];
                        yo = this._RandVecs3D[hash | 1];
                        zo = this._RandVecs3D[hash | 2];
                    } else {
                        let hash = this._HashR3(seed, i, j, k);
                        let index1 = hash & (63 << 2);
                        let index2 = (hash >> 6) & (255 << 2);
                        let xg = this._Gradients3D[index1];
                        let yg = this._Gradients3D[index1 | 1];
                        let zg = this._Gradients3D[index1 | 2];
                        let value = x0 * xg + y0 * yg + z0 * zg;
                        let xgo = this._RandVecs3D[index2];
                        let ygo = this._RandVecs3D[index2 | 1];
                        let zgo = this._RandVecs3D[index2 | 2];
                        xo = value * xgo;
                        yo = value * ygo;
                        zo = value * zgo;
                    }
                    vx += aaaa * xo;
                    vy += aaaa * yo;
                    vz += aaaa * zo;
                }

                let b = a;
                let i1 = i;
                let j1 = j;
                let k1 = k;
                let x1 = x0;
                let y1 = y0;
                let z1 = z0;

                if (ax0 >= ay0 && ax0 >= az0) {
                    x1 += xNSign;
                    b = b + ax0 + ax0;
                    i1 -= xNSign * this._PrimeX;
                } else if (ay0 > ax0 && ay0 >= az0) {
                    y1 += yNSign;
                    b = b + ay0 + ay0;
                    j1 -= yNSign * this._PrimeY;
                } else {
                    z1 += zNSign;
                    b = b + az0 + az0;
                    k1 -= zNSign * this._PrimeZ;
                }

                if (b > 1) {
                    b -= 1;
                    let bbbb = b * b * (b * b);
                    let xo, yo, zo;
                    if (outGradOnly) {
                        let hash = this._HashR3(seed, i1, j1, k1) & (255 << 2);
                        xo = this._RandVecs3D[hash];
                        yo = this._RandVecs3D[hash | 1];
                        zo = this._RandVecs3D[hash | 2];
                    } else {
                        let hash = this._HashR3(seed, i1, j1, k1);
                        let index1 = hash & (63 << 2);
                        let index2 = (hash >> 6) & (255 << 2);
                        let xg = this._Gradients3D[index1];
                        let yg = this._Gradients3D[index1 | 1];
                        let zg = this._Gradients3D[index1 | 2];
                        let value = x1 * xg + y1 * yg + z1 * zg;
                        let xgo = this._RandVecs3D[index2];
                        let ygo = this._RandVecs3D[index2 | 1];
                        let zgo = this._RandVecs3D[index2 | 2];
                        xo = value * xgo;
                        yo = value * ygo;
                        zo = value * zgo;
                    }
                    vx += bbbb * xo;
                    vy += bbbb * yo;
                    vz += bbbb * zo;
                }

                if (l === 1) break;

                ax0 = 0.5 - ax0;
                ay0 = 0.5 - ay0;
                az0 = 0.5 - az0;

                x0 = xNSign * ax0;
                y0 = yNSign * ay0;
                z0 = zNSign * az0;

                a += 0.75 - ax0 - (ay0 + az0);

                i += (xNSign >> 1) & this._PrimeX;
                j += (yNSign >> 1) & this._PrimeY;
                k += (zNSign >> 1) & this._PrimeZ;

                xNSign = -xNSign;
                yNSign = -yNSign;
                zNSign = -zNSign;

                seed += 1293373;
            }

            coord.x += vx * warpAmp;
            coord.y += vy * warpAmp;
            coord.z += vz * warpAmp;
        };

        if (arguments.length === 7) {
            R2(
                arguments[0],
                arguments[1],
                arguments[2],
                arguments[3],
                arguments[4],
                arguments[5],
                arguments[6]
            );
        }

        if (arguments.length === 8) {
            R3(
                arguments[0],
                arguments[1],
                arguments[2],
                arguments[3],
                arguments[4],
                arguments[5],
                arguments[6],
                arguments[7]
            );
        }
    }
}

class Vector2 {
    /**
     * 2d Vector
     * @param {number} x
     * @param {number} y
     */
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }
}

class Vector3 {
    /**
     * 3d Vector
     * @param {number} x
     * @param {number} y
     * @param {number} z
     */
    constructor(x, y, z) {
        this.x = x;
        this.y = y;
        this.z = z;
    }
}

/*
dirt, 
grassblocktop, 
stone, 
depthstone, 
bedrock, 
coal, 
iron, 
gold, 
titanium, 
sapphire, 
diamond, 
dcoal, 
diron, 
dgold, 
dtitaniu, 
dsapphire, 
ddiamond, 
depthemerald, 
dadamantine, 
urock, 
uemerald, 
uadamantine, 
logoak, 
leavesoak, 
leavesoakapple, 
planksoak, 
logoakstripped, 
oaksapling, 
sbrick, 
stiles, 
smbrick, 
dbrick, 
dtiles, 
dmbrick, 
ubrick, 
utiles, 
umbrick, 
grassblockside, 
dirtystone, 
snowtop, 
snowside, 
sand, 
sandstone,
emerald,
adamantine,
cutsandstone,
carvedsandstone,
sandstonebrick
*/
//left off at line 612, maybe revert scale changes. also line 21 make scale smaller
import {Engine} from "noa-engine"
/*let CreateBox = exportsB.C,
    Texture = exportsB.T,
    ae = exportsB.M,
    Me = exportsB.V,
    re = exportsB.a,
    H = exportsB.b,
    Ce = exportsB.c,
    ve = exportsB.d,
    CreateMesh = exportsB.m;*/
import {C as CreateBox, T as Texture, M as ae, V as Me, a as re, b as H, c as Ce, d as ve, m as CreateMesh} from "../minified-babylon.js";
/*import{
    C as D,
    T as Texture,
    M as ae,
    V as Me,
    a as re,
    b as H,
    c as Ce,
    d as ve
}from"https://l16-f516206700196.github.io/adamantine-craft/assets/babylon.39bd9ef3.js";*/


const atlas = `data:image/png;base64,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`
var opts = {
    debug: true,
    showFPS: true,
    chunkSize: 16,
    chunkAddDistance: 6,
    chunkRemoveDistance: 8,
    playerWidth:0.5,
    playerHeight:1.8,
    blockTestDistance:7,
    tickRate:20,
    playerStart: [-869.5,5,781.5],
    // See `test` example, or noa docs/source, for more options
}//wtf = [3452.5,107,771.5]
var noa = new Engine(opts),e=noa;
    
//perlin by RustyRhino839033 / L16_F51620
let seedNum = 0;//Math.floor(Math.random()*2147483648);
let blockScale=0.135;
let heightScaleDiv=21;
let heightScale=1; //heightScaleDiv/heightScale
let caveScale=0.03125;
let caveHeightScaleDiv=4;
let caveHeightScale=3;
const featureScales={
    temperature:0.27,
    humidity:0.23,
    hillyness:0.06,
    peculiarity:0.15,
    forest:0.23,
    continentalness:0.32,
    erosion:0.29,
}
const featureAdd={
    temperature:395119,
    humidity:705053,
    hillyness:587371,
    peculiarity:251429,
    
    forest:367781,
    feature1:829057,
    feature2:291689,
    feature3:788933,
    
    continentalness:438667,
    
    erosion:229693,
    /**/
}
//continentalness, erosion, and pv based on mc https://www.youtube.com/watch?v=ob3VwY4JyzE
const contScales=[
    [-1,36],
    [-0.65,40],
    [-0.635,64],
    [-0.625,56],
    [-0.4375,60],
    [-0.3125,46],
    [-0.1875,64],
    [-0.135,72],
    [-0.0625,76],
    [0,72],
    [0.015,80],
    [0.025,80],
    [0.04,92],
    [0.15,104],
    [0.3,88],
    [0.35,124],
    [0.6,120],
    [0.62,152],
    [0.67,116],
    [0.9,112],
    [0.92,232],
    [1,216],
];



const featureNoises={
    temperature:new FastNoiseLite(),
    humidity:new FastNoiseLite(),
    hillyness:new FastNoiseLite(),
    peculiarity:new FastNoiseLite(),
    forest:new FastNoiseLite(),
    feature1:new FastNoiseLite(),
    feature2:new FastNoiseLite(),
    feature3:new FastNoiseLite(),
    continentalness:new FastNoiseLite(),
    erosion:new FastNoiseLite(),
    //f:new FastNoiseLite(),

}

for(let i in featureAdd){
    featureNoises[i].SetNoiseType(FastNoiseLite.NoiseType.OpenSimplex2S);
    featureNoises[i].SetSeed(featureAdd[i]+seedNum);
}

const dot = (a,b0,b1) => (a[0]*b0)+(a[1]*b1);
const dot3 = (a,b0,b1,b2) => (a[0]*b0)+(a[1]*b1)+(a[2]*b2);
const fade = x => 6*(x**5) - 15*(x**4) + 10*(x**3);
const invlerp = (a,b,n) => b===a?0:(n-a)/(b-a);
const smoothstep=(a,b,n)=>{
    let t = Math.max(0,Math.min(1,(n-a)/(b-a)));
    return 6*(t**5) - 15*(t**4) + 10*(t**3);
}
const closestSplinePoints = (n, arr) => {
    for(let j=0; j<arr.length; j++){ 
        if(arr[j+1][0]>=n)return j;
        
    }
    return arr.length-2
    
}
const getPoint = (n, splinePts, a) => {
    n = Math.max(-1,Math.min(1,n));
    const j = closestSplinePoints(n,splinePts);
    let t = invlerp(splinePts[j][0],splinePts[j+1][0],n)
    t = Math.max(0,Math.min(1,t));
    a ??= 0.5;
    
    const p1 = splinePts[j][1],
          p2 = splinePts[j+1][1],
          p0 = splinePts[j-1] ? splinePts[j-1][1] : p1,
          p3 = splinePts[j+2] ? splinePts[j+2][1] : p2;
    
    const t2=t*t,
          t3=t2*t;
    const c0=(-a*t)+(2*a*t2)+(-a*t3),
          c1=1+((a-3)*t2)+((2-a)*t3),
          c2=(a*t)+((3-2*a)*t2)+((a-2)*t3),
          c3=(-a*t2)+(a*t3);
    return c0*p0 + c1*p1 + c2*p2 + c3*p3
}
// https://cdn.jsdelivr.net/npm/fastnoise-lite@1.1.1/FastNoiseLite.js
// e ewrwrwerwerwrwerwerwer
//import FastNoiseLite from "./lib/fastnoise-lite.js"
// code for terrain generation by L16_F51620 / FWJ7_672 (zhixing856 on Discord)
const lerp = (a,b,t) => a * (1 - t) + t * b;
const generateHash = n => {
    let hash = 2166136261;
    for(let i=0; i<n.length; i++){
        hash^=n.charCodeAt(i);
        hash = Math.imul(hash, 2654435769)
    }
    return hash;
}
let seedGiven = `0`;
let seed = generateHash(seedGiven);
const normaliser = x => (1+x/4294967295)/2
const hashFromXYZ = (x,y,z) => {
    let hash = 285212671;
    //1598699, 4770173, 57751301
    let n = (1598699 * x + 4770173 * y + 5775149 * z * seed + hash) | 0;
    n ^= n>>>13;
    n ^= n<<23;
    n ^= n>>>7;
    return Math.imul(n, 2654435769);
}
const nHFXYZ = (x,y,z) => {
    let cn = hashFromXYZ(x,y,z);
    return normaliser(cn);
}
/**
 * Tomorrow:
 * 1. Port new changes to 3dTerrainGenAtt3
 */
const randomS = n => {
    n = (n + 2166136261) | 0
    n ^= n>>>5;
    n ^= n<<17;
    n ^= n>>>13;
    return Math.imul(n, 2654435769);
}
const randomSD = n => {
    let cn = randomS(n);
    return normaliser(cn)
}
let audioLimit = 6;
let audioRequests = 0;
let audioHistory = 0;
const playAudio = src => {
    audioRequests+=1;
    if(audioHistory>=audioLimit)return console.warn(`Too many sounds played in one tick — ${audioRequests} > ${audioHistory}`)
    var audio = new Audio(src);
    audio.play();
    audioHistory+=1;
}
let audios = {
    "pickUp":["data:audio/mpeg;base64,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MEvjBgRjid5gwAOKi8SQNDhl/i6wjBwKTEQaxtgicSwUvgGJvK7T6q4a+3ZHBWEtuvcWC2QQe01f8OJ0CEKGheGkfR4cJhlOldUgbunfMw7Dz0JDJpTifw6JQ42fPlK+tT1NAMSCMDEgdAG4y2oebBeciC3HWvHEZZr6aBr3//////////////s6tS+kp+fz/1z/5////////7yt5Mz2dvWucy3nbiJMQU1FMy4xMDCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqREYYAASAAFIgiPi+wKAv8iETFxFHIKC/+ayonKoJhhGZsi/5nUemIDAYEEpiwN/5iAmmAiaZYEgsKUqVbP/zD4EMkHUwewDGLLROa6FwMYPBn//mNlSZKGhi0lH/+9JkLgAL43xGpm+AAAAADSDAAAAAAAGkHAAAIAAANIOAAASkU4YqUogAJa1HlPYwOFv/e/MpEoibBlwPnBSecPbhy5lmIRIDQ0YvDBgoimAASARN///+ajhhhVUHk24dKf51KlglxGYzSGDpAsw4FzB5SBIQDAkDQV//rX+YtQA0QxACjDZgM9nIKo8zelBGRTIAEjgNARgMARlpUXYC7CgX/////6WBi0dGGgyYUKpi4dGQQgYJGRj0JmlCsbKMZmMnPCoK2BpLsInL5L8mDRgAQkTBL///////BhhBhjGpIZzARhEJNmMfhMxeGgUAU/SYDGFAaCQ4YBBREJ0xXJLzL3ZSpSYKDsqa1I3Ra6w3sM//////////goAjAHUsfp16WJP/SOWy5nMkhLnOL///////+/tWllP4yn8YjqtTZdrVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ=="],
    
}
    
let queuedBlock=[],qBRequiresUnder=[],queuedBlockConditional=[]
// block materials
let stack256=[
];
let gens={
    coal_gen:[-360,120,5,12,8],
    iron_gen:[-360,120,4.5,9,7],
    gold_gen:[-360,-16,4,6,6],
    titanium_gen:[-360,-32,3,5,6],
    sapphire_gen:[-360,-64,3,5,5],
    diamond_gen:[-360,-192,2,4,5],
    emerald_gen:[-512,-288,1.5,3,4],
    adamantine_gen:[-864,-480,1,2,3],
}


// [blockID,x,y,z]


const genFunc=(x,y,z,oreS,genName)=>{
    let oreN=ID_TO_BLOCK[oreS];
    let genInfo=gens[genName],genAmt=genInfo[3];
    for(let I=0;I<genAmt;I++){
        let sr1=(Math.round(randomS(generateHash(`${x},${y},${z}|${seedNum}|${oreN}|${I}xu`)))-0.5)*2,
            sr2=(Math.round(randomS(generateHash(`${x},${y},${z}|${seedNum}|${oreN}|${I}zu`)))-0.5)*2;
        let r1=Math.round(sr1*(randomS(generateHash(`${x},${y},${z}|${seedNum}|${oreN}|${I}x`)))*Math.ceil(Math.sqrt(genInfo[4]))),
            r2=sr2*(randomS(generateHash(`${x},${y},${z}|${seedNum}|${oreN}|${I}z`)))*Math.ceil(Math.sqrt(genInfo[4]));
        if(isStone.includes(noa.getBlock(x+r1,y,z+r2)))queuedBlock.push([oreS,x+r1,y,z+r2]);
    }
    if(isStone.includes(noa.getBlock(x,y,z)))queuedBlock.push([oreS,x,y,z]);
}

let Ai=-1;
noa.registry.registerMaterial('dirt', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('grass_block_top', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('grass_block_side',{textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('rocky_dirt',{textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('gravel',{textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('stone', {textureURL:atlas,atlasIndex:++Ai,texHasAlpha:!0}); //stone
noa.registry.registerMaterial('depthstone', {textureURL:atlas,atlasIndex:++Ai,texHasAlpha:!0}); 
noa.registry.registerMaterial('erythrite', {textureURL:atlas,atlasIndex:++Ai,texHasAlpha:!0});
noa.registry.registerMaterial('chlorite', {textureURL:atlas,atlasIndex:++Ai,texHasAlpha:!0});
noa.registry.registerMaterial('kyanite', {textureURL:atlas,atlasIndex:++Ai,texHasAlpha:!0});
noa.registry.registerMaterial('bedrock', {textureURL:atlas,atlasIndex:++Ai,texHasAlpha:!0});
noa.registry.registerMaterial("workbench_top",{textureURL:atlas,atlasIndex:++Ai});

noa.registry.registerMaterial('stone_coal_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('stone_copper_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('stone_iron_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('stone_amethyst_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('stone_gold_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('stone_titanium_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('stone_sapphire_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('stone_diamond_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('stone_opal_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('stone_tourmaline_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('stone_emerald_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('stone_maxixe_beryl_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('stone_painite_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('stone_tanzanite_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('stone_adamantine_ore', {textureURL:atlas,atlasIndex:++Ai});

noa.registry.registerMaterial('depthstone_coal_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('depthstone_copper_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('depthstone_iron_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('depthstone_amethyst_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('depthstone_gold_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('depthstone_titanium_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('depthstone_sapphire_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('depthstone_diamond_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('depthstone_opal_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('depthstone_tourmaline_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('depthstone_emerald_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('depthstone_maxixe_beryl_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('depthstone_painite_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('depthstone_tanzanite_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('depthstone_adamantine_ore', {textureURL:atlas,atlasIndex:++Ai});

noa.registry.registerMaterial('erythrite_coal_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('erythrite_copper_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('erythrite_iron_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('erythrite_amethyst_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('erythrite_gold_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('erythrite_titanium_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('erythrite_sapphire_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('erythrite_diamond_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('erythrite_opal_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('erythrite_tourmaline_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('erythrite_emerald_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('erythrite_maxixe_beryl_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('erythrite_painite_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('erythrite_tanzanite_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('erythrite_adamantine_ore', {textureURL:atlas,atlasIndex:++Ai});

noa.registry.registerMaterial('chlorite_coal_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('chlorite_copper_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('chlorite_iron_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('chlorite_amethyst_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('chlorite_gold_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('chlorite_titanium_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('chlorite_sapphire_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('chlorite_diamond_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('chlorite_opal_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('chlorite_tourmaline_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('chlorite_emerald_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('chlorite_maxixe_beryl_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('chlorite_painite_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('chlorite_tanzanite_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('chlorite_adamantine_ore', {textureURL:atlas,atlasIndex:++Ai});

noa.registry.registerMaterial('kyanite_coal_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('kyanite_copper_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('kyanite_iron_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('kyanite_amethyst_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('kyanite_gold_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('kyanite_titanium_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('kyanite_sapphire_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('kyanite_diamond_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('kyanite_opal_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('kyanite_tourmaline_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('kyanite_emerald_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('kyanite_maxixe_beryl_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('kyanite_painite_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('kyanite_tanzanite_ore', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('kyanite_adamantine_ore', {textureURL:atlas,atlasIndex:++Ai});
++Ai;
noa.registry.registerMaterial('water', {color:[0.13,0.95,1,0.5]});
noa.registry.registerMaterial('lava', {textureURL:atlas,atlasIndex:++Ai,texHasAlpha:!0});

noa.registry.registerMaterial('log_oak_side', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('log_oak_top', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('leaves_oak', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('leaves_oak_apple', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('planks_oak', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('log_oak_stripped_side', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('log_oak_stripped_top', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('sapling_oak', {textureURL:atlas,atlasIndex:++Ai});

noa.registry.registerMaterial('stone_brick', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('stone_tiles', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('mini_stone_bricks', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('stone_cut',{textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('depthstone_brick', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('depthstone_tiles', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('mini_depthstone_bricks', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('depthstone_cut',{textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('erythrite_brick', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('erythrite_tiles', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('mini_erythrite_bricks', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('erythrite_cut',{textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('chlorite_brick', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('chlorite_tiles', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('mini_chlorite_bricks', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('chlorite_cut',{textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('kyanite_brick', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('kyanite_tiles', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('mini_kyanite_bricks', {textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('kyanite_cut',{textureURL:atlas,atlasIndex:++Ai});
noa.registry.registerMaterial('snow_top',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('snow_side',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('sand',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('sandstone',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('sandstone_smooth',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('sandstone_cut',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('sandstone_carved',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('sandstone_brick',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('sandstone_tiles',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('mini_sandstone_bricks',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('jungle_grass_block_top',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('jungle_grass_block_side',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('log_jungle_side',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('log_jungle_top',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('leaves_jungle',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('planks_jungle',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('log_jungle_stripped_side',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('log_jungle_stripped_top',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('sapling_jungle',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('savanna_grass_block_top',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('savanna_grass_block_side',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('log_redwood_side',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('log_redwood_top',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('leaves_redwood',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('planks_redwood',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('log_redwood_stripped_side',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('log_redwood_stripped_top',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('cobbled_depthstone',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('magma',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('log_firewood_side',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('log_firewood_top',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('leaves_firewood',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('leaves_firewood_inferno_fruit',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('planks_firewood',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('log_firewood_stripped_side',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('log_firewood_stripped_top',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('red_sand',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('stone_andesite',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('stone_diorite',{textureURL:atlas,atlasIndex:++Ai})
noa.registry.registerMaterial('stone_granite',{textureURL:atlas,atlasIndex:++Ai})
//noa.registry.registerMaterial(name, {textureURL?: string, color?: number[]})
//imported straight from noa-examples/src/test/registration.js — line 214–236, then modified
//modify <textureImage> to be an image url
/*
var grassMesh = (() => {
    var testMat = noa.rendering.makeStandardMaterial('grass_deco_mat')
    testMat.diffuseTexture = new Texture(<textureImage>, scene, {
        samplingMode: Texture.NEAREST_SAMPLINGMODE,
        noMipmap: true,
    })
    testMat.emissiveColor.set(0.3, 0.3, 0.3)
    testMat.diffuseTexture.hasAlpha = true
    var plane = CreatePlane('grass_deco', {
        sideOrientation: Mesh.DOUBLESIDE,
    }, scene)
    plane.material = testMat
    return plane
})()
blockIDs.grassDeco = reg.registerBlock(_id++, {
    blockMesh: grassMesh,
    opaque: false,
    solid: false,
    onCustomMeshCreate: (mesh) => {
        mesh.position.y = 0.47
        mesh.rotation.y = Math.random() * 6.28
    },
})
*/
var Bi=0;
const BLOCK_TO_ID={
    //0 to 11
    air:0,
    dirt:noa.registry.registerBlock(++Bi, {material: "dirt"}),
    grass_block_full:noa.registry.registerBlock(++Bi, {material: "grass_block_top"}),
    grass_block_half:noa.registry.registerBlock(++Bi, {material: ["grass_block_top","dirt","grass_block_side"]}),
    rocky_dirt:noa.registry.registerBlock(++Bi, {material: "rocky_dirt"}),
    gravel:noa.registry.registerBlock(++Bi, {material: "gravel"}),
    stone:noa.registry.registerBlock(++Bi, {material: "stone"}),
    depthstone:noa.registry.registerBlock(++Bi, {material: "depthstone"}),
    erythrite:noa.registry.registerBlock(++Bi, {material: "erythrite"}),
    chlorite:noa.registry.registerBlock(++Bi, {material: "chlorite"}),
    kyanite:noa.registry.registerBlock(++Bi, {material: "kyanite"}),
    bedrock:noa.registry.registerBlock(++Bi, {material: "bedrock"}),
    //12 to 26
    stone_coal_ore:noa.registry.registerBlock(++Bi, {material: "stone_coal_ore"}),
    stone_copper_ore:noa.registry.registerBlock(++Bi, {material: "stone_copper_ore"}),
    stone_iron_ore:noa.registry.registerBlock(++Bi, {material: "stone_iron_ore"}),
    stone_amethyst_ore:noa.registry.registerBlock(++Bi, {material: "stone_amethyst_ore"}),
    stone_gold_ore:noa.registry.registerBlock(++Bi, {material: "stone_gold_ore"}),
    stone_titanium_ore:noa.registry.registerBlock(++Bi, {material: "stone_titanium_ore"}),
    stone_sapphire_ore:noa.registry.registerBlock(++Bi, {material: "stone_sapphire_ore"}),
    stone_diamond_ore:noa.registry.registerBlock(++Bi, {material: "stone_diamond_ore"}),
    stone_opal_ore:noa.registry.registerBlock(++Bi, {material: "stone_opal_ore"}),
    stone_tourmaline_ore:noa.registry.registerBlock(++Bi, {material: "stone_tourmaline_ore"}),
    stone_emerald_ore:noa.registry.registerBlock(++Bi, {material: "stone_emerald_ore"}),
    stone_maxixe_beryl_ore:noa.registry.registerBlock(++Bi, {material: "stone_maxixe_beryl_ore"}),
    stone_painite_ore:noa.registry.registerBlock(++Bi, {material: "stone_painite_ore"}),
    stone_tanzanite_ore:noa.registry.registerBlock(++Bi, {material: "stone_tanzanite_ore"}),
    stone_adamantine_ore:noa.registry.registerBlock(++Bi, {material: "stone_adamantine_ore"}),
    //27 to 41
    depthstone_coal_ore:noa.registry.registerBlock(++Bi, {material: "depthstone_coal_ore"}),
    depthstone_copper_ore:noa.registry.registerBlock(++Bi, {material: "depthstone_copper_ore"}),
    depthstone_iron_ore:noa.registry.registerBlock(++Bi, {material: "depthstone_iron_ore"}),
    depthstone_amethyst_ore:noa.registry.registerBlock(++Bi, {material: "depthstone_amethyst_ore"}),
    depthstone_gold_ore:noa.registry.registerBlock(++Bi, {material: "depthstone_gold_ore"}),
    depthstone_titanium_ore:noa.registry.registerBlock(++Bi, {material: "depthstone_titanium_ore"}),
    depthstone_sapphire_ore:noa.registry.registerBlock(++Bi, {material: "depthstone_sapphire_ore"}),
    depthstone_diamond_ore:noa.registry.registerBlock(++Bi, {material: "depthstone_diamond_ore"}),
    depthstone_opal_ore:noa.registry.registerBlock(++Bi, {material: "depthstone_opal_ore"}),
    depthstone_tourmaline_ore:noa.registry.registerBlock(++Bi, {material: "depthstone_tourmaline_ore"}),
    depthstone_emerald_ore:noa.registry.registerBlock(++Bi, {material: "depthstone_emerald_ore"}),
    depthstone_maxixe_beryl_ore:noa.registry.registerBlock(++Bi, {material: "depthstone_maxixe_beryl_ore"}),
    depthstone_painite_ore:noa.registry.registerBlock(++Bi, {material: "depthstone_painite_ore"}),
    depthstone_tanzanite_ore:noa.registry.registerBlock(++Bi, {material: "depthstone_tanzanite_ore"}),
    depthstone_adamantine_ore:noa.registry.registerBlock(++Bi, {material: "depthstone_adamantine_ore"}),
    //42 to 56
    erythrite_coal_ore:noa.registry.registerBlock(++Bi, {material: "erythrite_coal_ore"}),
    erythrite_copper_ore:noa.registry.registerBlock(++Bi, {material: "erythrite_copper_ore"}),
    erythrite_iron_ore:noa.registry.registerBlock(++Bi, {material: "erythrite_iron_ore"}),
    erythrite_amethyst_ore:noa.registry.registerBlock(++Bi, {material: "erythrite_amethyst_ore"}),
    erythrite_gold_ore:noa.registry.registerBlock(++Bi, {material: "erythrite_gold_ore"}),
    erythrite_titanium_ore:noa.registry.registerBlock(++Bi, {material: "erythrite_titanium_ore"}),
    erythrite_sapphire_ore:noa.registry.registerBlock(++Bi, {material: "erythrite_sapphire_ore"}),
    erythrite_diamond_ore:noa.registry.registerBlock(++Bi, {material: "erythrite_diamond_ore"}),
    erythrite_opal_ore:noa.registry.registerBlock(++Bi, {material: "erythrite_opal_ore"}),
    erythrite_tourmaline_ore:noa.registry.registerBlock(++Bi, {material: "erythrite_tourmaline_ore"}),
    erythrite_emerald_ore:noa.registry.registerBlock(++Bi, {material: "erythrite_emerald_ore"}),
    erythrite_maxixe_beryl_ore:noa.registry.registerBlock(++Bi, {material: "erythrite_maxixe_beryl_ore"}),
    erythrite_painite_ore:noa.registry.registerBlock(++Bi, {material: "erythrite_painite_ore"}),
    erythrite_tanzanite_ore:noa.registry.registerBlock(++Bi, {material: "erythrite_tanzanite_ore"}),
    erythrite_adamantine_ore:noa.registry.registerBlock(++Bi, {material: "erythrite_adamantine_ore"}),
    //57 to 71
    chlorite_coal_ore:noa.registry.registerBlock(++Bi, {material: "chlorite_coal_ore"}),
    chlorite_copper_ore:noa.registry.registerBlock(++Bi, {material: "chlorite_copper_ore"}),
    chlorite_iron_ore:noa.registry.registerBlock(++Bi, {material: "chlorite_iron_ore"}),
    chlorite_amethyst_ore:noa.registry.registerBlock(++Bi, {material: "chlorite_amethyst_ore"}),
    chlorite_gold_ore:noa.registry.registerBlock(++Bi, {material: "chlorite_gold_ore"}),
    chlorite_titanium_ore:noa.registry.registerBlock(++Bi, {material: "chlorite_titanium_ore"}),
    chlorite_sapphire_ore:noa.registry.registerBlock(++Bi, {material: "chlorite_sapphire_ore"}),
    chlorite_diamond_ore:noa.registry.registerBlock(++Bi, {material: "chlorite_diamond_ore"}),
    chlorite_opal_ore:noa.registry.registerBlock(++Bi, {material: "chlorite_opal_ore"}),
    chlorite_tourmaline_ore:noa.registry.registerBlock(++Bi, {material: "chlorite_tourmaline_ore"}),
    chlorite_emerald_ore:noa.registry.registerBlock(++Bi, {material: "chlorite_emerald_ore"}),
    chlorite_maxixe_beryl_ore:noa.registry.registerBlock(++Bi, {material: "chlorite_maxixe_beryl_ore"}),
    chlorite_painite_ore:noa.registry.registerBlock(++Bi, {material: "chlorite_painite_ore"}),
    chlorite_tanzanite_ore:noa.registry.registerBlock(++Bi, {material: "chlorite_tanzanite_ore"}),
    chlorite_adamantine_ore:noa.registry.registerBlock(++Bi, {material: "chlorite_adamantine_ore"}),
    //72 to 86
    kyanite_coal_ore:noa.registry.registerBlock(++Bi, {material: "kyanite_coal_ore"}),
    kyanite_copper_ore:noa.registry.registerBlock(++Bi, {material: "kyanite_copper_ore"}),
    kyanite_iron_ore:noa.registry.registerBlock(++Bi, {material: "kyanite_iron_ore"}),
    kyanite_amethyst_ore:noa.registry.registerBlock(++Bi, {material: "kyanite_amethyst_ore"}),
    kyanite_gold_ore:noa.registry.registerBlock(++Bi, {material: "kyanite_gold_ore"}),
    kyanite_titanium_ore:noa.registry.registerBlock(++Bi, {material: "kyanite_titanium_ore"}),
    kyanite_sapphire_ore:noa.registry.registerBlock(++Bi, {material: "kyanite_sapphire_ore"}),
    kyanite_diamond_ore:noa.registry.registerBlock(++Bi, {material: "kyanite_diamond_ore"}),
    kyanite_opal_ore:noa.registry.registerBlock(++Bi, {material: "kyanite_opal_ore"}),
    kyanite_tourmaline_ore:noa.registry.registerBlock(++Bi, {material: "kyanite_tourmaline_ore"}),
    kyanite_emerald_ore:noa.registry.registerBlock(++Bi, {material: "kyanite_emerald_ore"}),
    kyanite_maxixe_beryl_ore:noa.registry.registerBlock(++Bi, {material: "kyanite_maxixe_beryl_ore"}),
    kyanite_painite_ore:noa.registry.registerBlock(++Bi, {material: "kyanite_painite_ore"}),
    kyanite_tanzanite_ore:noa.registry.registerBlock(++Bi, {material: "kyanite_tanzanite_ore"}),
    kyanite_adamantine_ore:noa.registry.registerBlock(++Bi, {material: "kyanite_adamantine_ore"}),

    //87 to 88
    water:noa.registry.registerBlock(++Bi,{material:"water",fluid:!0,fluidDensity:0.67,viscosity:0.5}),
    workbench:noa.registry.registerBlock(++Bi, {})

};

//pine, aspen, cedar, oak, elm, acacia, cypress, redwood.
const startingOre = BLOCK_TO_ID.stone_coal_ore;
class Item {
    static damageData = {
        "sword":10,
        "axe":8,
        "pickaxe":7,
        "shovel":6,
        "hoe":3,
    };
    static tierData = {
        wood:{
            tier:1,
            damageMult:1,
            ttbMult:2,
        },
        stone:{
            tier:2,
            damageMult:1.4,
            ttbMult:4,
        },
        copper:{
            tier:2,
            damageMult:1.65,
            ttbMult:5,
        },
        iron:{
            tier:3,
            damageMult:2,
            ttbMult:6,
        },
        amethyst:{
            tier:4,
            damageMult:2.35,
            ttbMult:7,
        },
        gold:{
            tier:4,
            damageMult:2.8,
            ttbMult:8,
        },
        titanium:{
            tier:4,
            damageMult:3.25,
            ttbMult:10,
        },
        sapphire:{
            tier:5,
            damageMult:3.55,
            ttbMult:12,
        },
        diamond:{
            tier:6,
            damageMult:4,
            ttbMult:15,
        },
        opal:{
            tier:6,
            damageMult:4.8,
            ttbMult:19,
        },
        tourmaline:{
            tier:7,
            damageMult:5.35,
            ttbMult:22,
        },
        emerald:{
            tier:7,
            damageMult:5.75,
            ttbMult:25,
        },
        maxixeberyl:{
            tier:8,
            damageMult:6.45,
            ttbMult:30,
        },
        painite:{
            tier:8,
            damageMult:7,
            ttbMult:35,
        },
        tanzanite:{
            tier:9,
            damageMult:7.75,
            ttbMult:40,
        },
        adamantine:{
            tier:10,
            damageMult:8.8,
            ttbMult:48,
        },
    };
    constructor(id,/*texture,model,*/attributes){
        this.id = id;
        /*this.texture=texture;
        this.model=model;*/
        this.attributes=attributes;
    }
}

const ITEMS = {
    ...BLOCK_TO_ID,
    "wood_handle":new Item(++Bi, {
        craftingRecipes:[
            {
                recipe:[{itemChoices:["stick"],amount:1}]
            }
        ]
    }),
    "wood_sword":new Item(++Bi, {
        toolType: "sword",
        craftingRecipes: [
            {
                recipe:[{itemChoices:["wood_handle"],amount:1},{itemChoices:["wood_blade"],amount:1}],
                produces:1,
                craftBench: "Tool Bench",
            }
        ]
    }),
    "wood_axe":new Item(++Bi, {
        toolType: "axe",
    }),
    "stone_sword":new Item(++Bi, {
        toolType: "sword",
    }),
    "stone_axe":new Item(++Bi, {
        toolType: "axe",
    }),
    "copper_sword":new Item(++Bi, {
        toolType: "sword",
    }),
    "copper_axe":new Item(++Bi, {
        toolType: "axe",
    }),
    "iron_sword":new Item(++Bi, {
        toolType: "sword",
    }),
    "iron_axe":new Item(++Bi, {
        toolType: "axe",
    }),
    "amethyst_sword":new Item(++Bi, {
        toolType: "sword",
    }),
    "amethyst_axe":new Item(++Bi, {
        toolType: "axe",
    }),
    "gold_sword":new Item(++Bi, {
        toolType: "sword",
    }),
    "gold_axe":new Item(++Bi, {
        toolType: "axe",
    }),
    "titanium_sword":new Item(++Bi, {
        toolType: "sword",
    }),
    "titanium_axe":new Item(++Bi, {
        toolType: "axe",
    }),
    "sapphire_sword":new Item(++Bi, {
        toolType: "sword",
    }),
    "sapphire_axe":new Item(++Bi, {
        toolType: "axe",
    }),
    "diamond_sword":new Item(++Bi, {
        toolType: "sword",
    }),
    "diamond_axe":new Item(++Bi, {
        toolType: "axe",
    }),
    "opal_sword":new Item(++Bi, {
        toolType: "sword",
    }),
    "opal_axe":new Item(++Bi, {
        toolType: "axe",
    }),
    "tourmaline_sword":new Item(++Bi, {
        toolType: "sword",
    }),
    "tourmaline_axe":new Item(++Bi, {
        toolType: "axe",
    }),
    "emerald_sword":new Item(++Bi, {
        toolType: "sword",
    }),
    "emerald_axe":new Item(++Bi, {
        toolType: "axe",
    }),
    "maxixeberyl_sword":new Item(++Bi, {
        toolType: "sword",
    }),
    "maxixeberyl_axe":new Item(++Bi, {
        toolType: "axe",
    }),
    "painite_sword":new Item(++Bi, {
        toolType: "sword",
    }),
    "painite_axe":new Item(++Bi, {
        toolType: "axe",
    }),
    "tanzanite_sword":new Item(++Bi, {
        toolType: "sword",
    }),
    "tanzanite_axe":new Item(++Bi, {
        toolType: "axe",
    }),
    "adamantine_sword":new Item(++Bi, {
        toolType: "sword",
    }),
    "adamantine_axe":new Item(++Bi, {
        toolType: "axe",
    }),
}
const BLOCK_DATA = {
    "air":{
        solid:!0,
        itemTexture:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAG0lEQVR4AeTKMQ0AAACDsGX+RSMBAfTuJyIBAAAA//8knOMsAAAABklEQVQDAApQABHf04VIAAAAAElFTkSuQmCC",
        ttb:1,
        type:"none",
    },
    "dirt":{
        solid:!0,
        itemTexture:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAkklEQVR4AUyOwQrCMBBEp9tW2qrgTyl48iaCF3/Egwcv/nCjSY15i4UGHsnOTnbH7ud9hsflkOF5PebX7eRQm8rp2kZNXSt9s0JMivFTVLlmjVVq25XjxlLTnU1GseQ9TUoL3DCGURDKeMyY+q4XGHsRybAdBu3WG9WVIXkWf2Hid/yHoztPNILxE5HdNAhOzf0DAAD//60lSXQAAAAGSURBVAMAeyBQHnKlaiQAAAAASUVORK5CYII=",
        ttb:900,
        type:"gravel",
    },
    "grass_block_full":{
        solid:!0,
        itemTexture:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAlUlEQVR4ATyPQQrCMBBFv5OmLRTBoxXES+hC8EpuXLnxaFKwTdPYN9AGHmQm//+Z2O3VF7i/zwWuz748Ppf9blrPPGalIWue8lpJOS0K0dSeoqwk7yl2QVUddIhyMSIwGlUT3I0LEZYt0ZouihQYh+RCTIDYiKHIS/YRGIAUMKK4wO87+YKYqHmzbbn2WGvbhd8wEtEfAAD//8q7BbUAAAAGSURBVAMAei1aPO1ON3wAAAAASUVORK5CYIIA",
        ttb:1e3,
        type:"gravel",
    },
    "grass_block_half":{
        solid:!0,
        itemTexture:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAtUlEQVR4ATyMTQrCMBCFXyeNtY1SFx6sIF5CF4JXcuPKjRcpiqKFipeQ1k6T2InowGP+3vtovS+8aHNYeNFqV/jtcfmfCUP1bwt+WfSdHTbAsoPShPFMgzyHG7RRiEcKkUYwi0lEcogTFdLmxsEkkR+REqNhrgwhqbJBcmoDZVJ/zSQYUzGyqsM0yzB/xsgfLvT00oGSskXvPNI7g7mDlJCatoE+t6C8diEpj95ayCOmSFZI/wAAAP//lOBzuQAAAAZJREFUAwC8smMek8O1NQAAAABJRU5ErkJgggAA",
        ttb:950,
        type:"gravel",
    },
    "rocky_dirt":{
        solid:!0,
        itemTexture:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAA40lEQVR4ATxOO2sCYRAcVyG5y4MQAkmTIkVImhBCwMTOwndjJ4KNv0JBsLBQQVDw31haipVioWAliHgoHCicfvfw0/1AF5ZlZ3Z2hsqZqGy3mrJRr8lKNiaruaQsFQuykU+rnZ7+ExBCwLIsyPcg9o6Lm/kIXAG/H2SapiJt28Z2u0GAfMwBH39qkm/aV4QQezyuphCeB/fUu2FXTdq8fOJ+OVHN71n2EIxD+w5Du9ZA+mLMGNjvTtfxHEpdMlmvXyBm3YPE7W8EjmPDMAyGcM5E3tsPWLnudZTn1WygQvMVWx8BAAD//1c0cy0AAAAGSURBVAMA4stt/t24UY0AAAAASUVORK5CYIIA",
        ttb:2e3,
        type:"gravel",
    },
    "gravel":{
        solid:!0,
        itemTexture:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAnklEQVR4AUyPMQrCQBBFP3sIU5pCtBFEgpXogRQrySXUCwQ8wJ5DsRbBRrGIZWxEPMDqGxjIFvP4O/P/7IbNdpfWZZngYrlK1b5KMMZoDHX9VNbJBOezqS7nq0bjoQ7Hk/K8q0Ch2b683x7WbF6NAoUhnBDdH/QsEQaPJ4HmpChEAhpagguG2Q1pQkv4vL/CSYKvcW2/0P+4kwfjdP0DAAD//6w01zsAAAAGSURBVAMArf9nlR0iBPAAAAAASUVORK5CYII=",
        ttb:1.5e3,
        type:"gravel",
    },
    "stone":{
        solid:!0,
        itemTexture:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAgklEQVR4ATSOjQrDIAyEj5RW0ffdWFlhTy3+oF0/wcAHerlcYr/re8P5ft1wnZ/5RwPTU/u+K8aobdsUQpBzTr13UUbTzAQYSilKKU1DrVWWc9YSEZgmhcSZwNQSEcYYAt7HccjYhQAIrTWRCpiMhCVi5ibvPb3JPJIVNNnNsbBMfwAAAP//IFdzoAAAAAZJREFUAwD0iFMxkAiuCwAAAABJRU5ErkJggg==",
        ttb:5e3,
        type:"rock",
    },
    "depthstone":{
        solid:!0,
        itemTexture:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAm0lEQVR4ATyO0QqCQBBFL0uthmxC4kv9SfggQUT//w31Iga2SLoF5tmwhcMsM3PvHXOq6+l6OUeqYzUBvQWj+dnUCooyl7UrJclaLs/miWRC+Oh2b9U2XeTZDxrHt3zX/xZQ8aM6t1G5c9GBHi6GzW2WRgUxwBDCEGTIA6KWGCKIah5e/yOJ4EAq1od9gYmM969ojxoVkVgDG18AAAD//0kyBUcAAAAGSURBVAMAIelS3Xgw2aUAAAAASUVORK5CYII=",
        ttb:9e3,
        type:"rock",
    },
    "erythrite":{
        solid:!0,
        itemTexture:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAkklEQVR4AUyPQQrCQAxFQ6wUhUGELjyCKOjCA7lz6cl1IUVt7Uj9L9jSgc9MfvKSjF8O+/56OvbcU5132/DcdObFzNKiDCm0Nn+5QlHQyUD1u7Vn87GsuErLAJzqhxJNl0dys04GgKJD+R9RiSr0vtUvAwB0TIZhQqy0CwAeOcdkDAYUIkbk/K52LDVQ/GboQvEPAAD//wAJq8sAAAAGSURBVAMA4Jte/XZvgzwAAAAASUVORK5CYII=",
        ttb:18e3,
        type:"rock",
    },
    "chlorite":{
        solid:!0,
        itemTexture:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAnElEQVR4AUyPsQrCQAyGQ6wVKoIFOxXUxckXc3f2KZzdfbHq0KGH0gPPlrZfoKUH/4X8yZfc6fVx6m7Pc0ec63Lfm6cynDiOZJsmpiGV2v8IJuUOoRHkKi/u4+XftJLnqQFKd1l+xddhIo+HnQFANmGdrKwbahktpCgqAwAVkzWYEFm2EQA8aorJGgzWIHJETV9vZ48aKX4zTqG5BwAA//8ZBt8EAAAABklEQVQDAG6OYqeZSeK6AAAAAElFTkSuQmCC",
        ttb:27e3,
        type:"rock",
    },
    "kyanite":{
        solid:!0,
        itemTexture:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAnElEQVR4ATyOsQrCQBBEJ6tGMNgkoKRIJ/5s7Ozt/Se7K0QhaSSCUXPeO0kOHnvs7syslaeD35/rSHGsPdAbMYWXLk1QVqFmidaZV5EnYSJZ33m5y1tXN0Se7UePLlHT+v8CKn7UYiNtq1l0oIeLsbnK51FBDDCE/jXIyAOixhgiiLq5r6YjiUjDgVSsq90CE1lzl4hBjYo/1sDGDwAA//89V0I0AAAABklEQVQDAAnkV+uno6z7AAAAAElFTkSuQmCC",
        ttb:36e3,
        type:"rock",
    },
    "bedrock":{
        solid:!0,
        itemTexture:"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAj0lEQVR4AUyOwQrCMBBEh4C7l0YQBaH2Uk/1IP3/3zLxkPQQd1ZSGniEnZ1MJkyPqZHnPDfyWpa2rm+Hc4CdGAeoKmrdkFJGLZupcC2InCD6h0bO3HaTJ1DopPxFKWXHDemT4Vg8jTTF8wAS+C9FtQ7X2wXjeIeKUPIunkDTsRy3PTGwGF9S5N9ciBXnzPsHAAD//2yw304AAAAGSURBVAMA4BdKVB/krcEAAAAASUVORK5CYII=",
        ttb:-1,
        type:"rock",
    }
}
const sounds={
    gravel:[1,2,3,4,5],
    stone:[
        6,7,8,9,10,11,
        12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,
        27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,
        42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,
        57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,
        72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,
    ],
    wood:[],
    foliage:[],
    sand:[]
}

const Blocks=Object.keys(BLOCK_TO_ID),BIds=Object.values(BLOCK_TO_ID);
let ID_TO_BLOCK=[
    ...Blocks
];

const biomePalette={
    "plains":[2,52,1,3,3,96,97,98],
    "plains_forest":[2,52,1,3,3,96,97,98],
    "snowy_plains":[54,55,1,3,3,96,97,98],
    "snowy_forest":[54,55,1,3,3,96,97,98],
    "desert":[56,56,56,57,3,96,97,98],
    "jungle_forest":[64,65,1,3,3,96,97,98],
    "red_desert":[56,56,56,57,3,96,97,98],
    "magma":[85,20,20,20,20,85,85,85],
}
// block types and their material names

const playBlockSound=blockID=>{
    if(sounds.gravel.includes(blockID)){playAudio(`https://l16-f516206700196.github.io/adamantine-craft/hello-world/sounds/gravel${Math.ceil(Math.random()*6)}.mp3`)}
    if(sounds.stone.includes(blockID)){playAudio(`https://l16-f516206700196.github.io/adamantine-craft/hello-world/sounds/stone${Math.ceil(Math.random()*6)}.mp3`)}
    if(sounds.wood.includes(blockID)){playAudio(`https://l16-f516206700196.github.io/adamantine-craft/hello-world/sounds/wood${Math.ceil(Math.random()*6)}.mp3`)}
}
var nameToDisplayNameOverrides={
    "grass_block_full":"Grass Block (Full)",
    "leaves_oak_apple":"Oak Leaves With Apple",
    "log_oak_stripped":"Oak Log (Stripped)",
    "grass_block_half":"Grass Block (Half)",
    "snow_full":"Snow Block (Full)",
    "snow_half":"Snow Block (Half)",
    "jungle_grass_block_full":"Jungle Grass Block (Full)",
    "jungle_grass_block_half":"Jungle Grass Block (Half)",
    "savanna_grass_block_full":"Savanna Grass Block (Full)",
    "savanna_grass_block_half":"Savanna Grass Block (Half)",
}

const nameToDisplayName=n=>{
    if(n in nameToDisplayNameOverrides)return nameToDisplayNameOverrides[n];
    return n.toUpperCase().replaceAll(/ /g,"");
}
//noa.registry.registerMaterial(blockID, opts)



/*
 * 
 *      World generation
 * 
 *  The world is divided into chunks, and `noa` will emit an 
 *  `worldDataNeeded` event for each chunk of data it needs.
 *  The game client should catch this, and call 
 *  `noa.world.setChunkData` whenever the world data is ready.
 *  (The latter can be done asynchronously.)
 * 
*/



const DNScales=[
    [ -1, -1 ],
    [ -0.93, -0.978 ],
    [ -0.75, -0.9 ],
    [ -0.72, -0.8 ],
    [ -0.5, -0.766 ],
    [ -0.47, -0.734 ],
    [ -0.25, -0.66 ],
    [ 0, -0.4 ],
    [ 0.07, -0.324 ],
    [ 0.2, -0.216 ],
    [ 0.27, 0.192 ],
    [ 0.3, 0.35 ],
    [ 0.34, 0.192 ],
    [ 0.4, 0 ],
    [ 0.6, -0.096 ],
    [ 0.8, 0.096 ],
    [ 0.92, 1 ],
    [ 0.98, 0.504 ],
    [ 1, 0.4 ]
];
const mshape = x => 1 - Math.abs(3*Math.abs(x)-2)


let simplexD = new FastNoiseLite(seed) //D => default
simplexD.SetNoiseType(FastNoiseLite.NoiseType.OpenSimplex2S)
simplexD.SetFrequency(3/64)
simplexD.SetFractalOctaves(6);
simplexD.SetFractalLacunarity(2);
simplexD.SetFractalType(FastNoiseLite.FractalType.DomainWarpProgressive);
let densityM2 = new FastNoiseLite(seed + 576967)
densityM2.SetNoiseType(FastNoiseLite.NoiseType.OpenSimplex2S)
densityM2.SetFrequency(0.002)
densityM2.SetFractalOctaves(3);
densityM2.SetFractalLacunarity(2);
densityM2.SetFractalType(FastNoiseLite.FractalType.Ridged);
let densityModifier = new FastNoiseLite(seed + 663209)
densityModifier.SetNoiseType(FastNoiseLite.NoiseType.OpenSimplex2S)
densityModifier.SetFrequency(0.002)
densityModifier.SetFractalOctaves(3);
densityModifier.SetFractalLacunarity(2);
densityModifier.SetFractalType(FastNoiseLite.FractalType.Ridged);
let caves = new FastNoiseLite(seed + 991867) //D => default
caves.SetNoiseType(FastNoiseLite.NoiseType.OpenSimplex2S)
caves.SetFrequency(0.01)
caves.SetFractalOctaves(5);
caves.SetFractalLacunarity(2)
caves.SetFractalType(FastNoiseLite.FractalType.DomainWarpProgressive);
let caveBlob = new FastNoiseLite(seed + 671537) //D => default
caveBlob.SetNoiseType(FastNoiseLite.NoiseType.OpenSimplex2S)
caveBlob.SetFrequency(0.01)
caveBlob.SetFractalOctaves(7);
caveBlob.SetFractalLacunarity(2);
let weirdMountThing = new FastNoiseLite(seed + 159869);
weirdMountThing.SetNoiseType(FastNoiseLite.NoiseType.OpenSimplex2S)
weirdMountThing.SetFrequency(0.0075)
weirdMountThing.SetFractalOctaves(2);
weirdMountThing.SetFractalLacunarity(2);
weirdMountThing.SetFractalType(FastNoiseLite.FractalType.FBm);
let heightWMT = new FastNoiseLite(seed + 991909);
heightWMT.SetNoiseType(FastNoiseLite.NoiseType.OpenSimplex2S)
heightWMT.SetFrequency(0.0075)
heightWMT.SetFractalOctaves(2);
heightWMT.SetFractalLacunarity(2);
heightWMT.SetFractalType(FastNoiseLite.FractalType.FBm);
let erosion = new FastNoiseLite(seed + 134123) //D => default
erosion.SetNoiseType(FastNoiseLite.NoiseType.OpenSimplex2S)
erosion.SetFrequency(0.01)
erosion.SetFractalOctaves(2);
erosion.SetFractalLacunarity(2);
erosion.SetFractalType(FastNoiseLite.FractalType.Ridged);
let oreDensity = new FastNoiseLite(seed + 477017)
oreDensity.SetNoiseType(FastNoiseLite.NoiseType.OpenSimplex2S)
oreDensity.SetFrequency(0.01)
oreDensity.SetFractalOctaves(2);
oreDensity.SetFractalLacunarity(2);
const getOreDensity = (x,y,z) => oreDensity.GetNoise(x,y,z)**2;
let oreCD = new FastNoiseLite(seed + 577513)
oreCD.SetNoiseType(FastNoiseLite.NoiseType.OpenSimplex2S)
oreCD.SetFrequency(0.01)
oreCD.SetFractalOctaves(2);
oreCD.SetFractalLacunarity(2);
let worleyD = new FastNoiseLite(seed) //D => default
worleyD.SetNoiseType(FastNoiseLite.NoiseType.Cellular)
worleyD.SetFrequency(0.02)
worleyD.SetFractalOctaves(2);
worleyD.SetFractalLacunarity(2);
worleyD.SetFractalType(FastNoiseLite.FractalType.FBm);

const getOreCD = (x,y,z) => oreCD.GetNoise(x,y,z)**2;
const shouldBeCaveAir = (x,y,z) => {
    let cN = caves.GetNoise(x,y,z), CN = caveBlob.GetNoise(x,y,z);
    return (1-Math.abs(cN)<0.20 || CN>0.82)
}


const blockPalette = {
    default:[3,1,6,6,87],
}
const ss = n => n * n * n * (n * (n * 6 + -15) + 10);
const s = m => {let n = m**0.75; return n * n * (3 - n * 2)}
const calcOffsetV = (x,y,z) => {
    let WMT = weirdMountThing.GetNoise(x,z);
    let hWMT = 7*((heightWMT.GetNoise(x,z)+1)/2);
    let offsetValue = 16;
    if(WMT>0.72){
        offsetValue += hWMT*Math.min(1, s((100/hWMT) * (WMT - 0.72)))
    }
    return offsetValue;
}
const calcDensity = (x,y,z) => {
    let DN = getPoint(densityModifier.GetNoise(x,y,z),DNScales); // [-1,1]
    return -((0.75+(12*((0.5*(1+densityM2.GetNoise(x,y,z)))**2)))*DN);
}
const getNoise = (x,y,z) => {
    let EN = ((erosion.GetNoise(x,z)+1)/2);
    let offsetValue = calcOffsetV(x,y,z);
    let noise = simplexD.GetNoise(x,y,z) - ((y-offsetValue) / Math.max(0.5,12*EN));
    return noise;
}
const shouldBeBlock = (n,x,y,z) => n>0 && !shouldBeCaveAir(x,y,z);
class RO {
    static BiasLess = (a, b, v, p) => lerp(a,b,v**(p || 2));
    static BiasMore = (a, b, v, p) => lerp(a,b,v ** (1/(p || 2)));
    static BiasMid = (a, b, v) => lerp(a,b,1-Math.abs(2*v-1));
    static Normal = (a, b, v) => lerp(a,b,v);
    constructor(perChunk,minY,maxY,maxC,heightBias,cBias,hBPower,cBPower){
        this.perChunk=Math.max(1,perChunk||1);
        this.minY=minY;
        this.maxY=maxY;
        this.maxC=Math.max(1,maxC||1);
        this.heightBias=heightBias || RO.Normal;
        this.cBias = cBias || RO.BiasMid;
        this.hBPower = Math.max(2,hBPower||2);
        this.cBPower = Math.max(2,cBPower||2);
    }
    getAmountPerChunk(x,y,z){
        x = Math.floor(x/16)*16; y = Math.floor(y/16)*16; z = Math.floor(z/16)*16;
        return this.heightBias(0,this.perChunk,getOreDensity(x,y,z),this.hBPower);
    }
    getCount(x,y,z){
        return this.cBias(1,this.maxC,getOreCD(x,y,z),this.cBPower);
    }
}
//queuedCodeSnippets = [];
let oreOverridesSet = 0;
let oreBlockOverrides = [6,7,8,9,10]
let Ci = startingOre-1;
const oreReg = {
    [++Ci]:new RO(16,-96,191,20,RO.BiasMid,RO.BiasMore),
    [++Ci]:new RO(8,-192,191,15,RO.BiasMid,RO.BiasLess),
    [++Ci]:new RO(6,-192,191,12,RO.BiasLess,RO.BiasLess),
    [++Ci]:new RO(6,-192,-65,12,RO.BiasLess,RO.BiasLess),
    [++Ci]:new RO(5,-240,-129,11,RO.BiasMid),
    [++Ci]:new RO(4,-256,-161,9,RO.Normal,RO.Normal),
    [++Ci]:new RO(4,-384,-193,8,RO.BiasLess,RO.BiasMid),
    [++Ci]:new RO(3,-416,-225,8,RO.BiasLess,RO.BiasLess,2,3),
    [++Ci]:new RO(3,-464,-401,6,RO.BiasLess,RO.BiasMid,2,3),
    [++Ci]:new RO(2,-528,-433,7,RO.BiasLess,RO.BiasMid,2,3), //make it yellow-green
    [++Ci]:new RO(4,-560,-513,3,RO.BiasLess,RO.BiasLess,2,3),
    [++Ci]:new RO(2,-672,-641,7,RO.BiasLess,RO.BiasLess,2,3),
    [++Ci]:new RO(1,-704,-657,12,RO.BiasLess,RO.BiasLess,2,3),
    [++Ci]:new RO(2,-768,-737,6,RO.BiasLess,RO.BiasLess,2,3),
    [++Ci]:new RO(1,-832,-817,8,RO.BiasLess,RO.BiasLess,2,4),
}
const oreOverrides = new Map();
let CG = 16;
const ooB = x => x<0 || x>=CG;
const genOreOverride = (cx,cy,cz) => {
    const x = Math.floor(cx/CG)*CG, y = Math.floor(cy/CG)*CG, z = Math.floor(cz/CG)*CG;
    for(let [v,[i,I]] of Object.entries(oreReg).entries()){
        if(y>I.maxY || y<I.minY)continue;
        for(let j=0; j<I.getAmountPerChunk(x,y,z); j++){
            let chunkOreSeed = hashFromXYZ(x+j*v*71,y+j*v*137,z+j*v*19)
            let [X,Y,Z] = [~~(CG*randomSD(chunkOreSeed)),~~(CG*randomSD(chunkOreSeed+2258329)),~~(CG*randomSD(chunkOreSeed+8778061))]
                //[Math.floor(CG*randomSD(x + j * v * 71)),Math.floor(CG*randomSD(y + j * v * 137)),Math.floor(CG*randomSD(z + j * v * 19))]
            let _x=x+X,_y=y+Y,_z=z+Z;
            let str = `${x+X},${y+Y},${z+Z}`;
            oreOverrides.set(str,i);
            oreOverridesSet++;
            let amt = I.getCount(_x,_y,_z)-1;
            for(let k=0;k<amt;k++){
                let dX=(Math.floor(3*randomSD(hashFromXYZ(_x*_x,_y,_z)*(k+1))))-1,
                    dY=(Math.floor(3*randomSD(hashFromXYZ(_x,_y*_y,_z)*(k+1))))-1,
                    dZ=(Math.floor(3*randomSD(hashFromXYZ(_x,_y,_z*_z)*(k+1))))-1;
                
                X += dX; Y += dY; Z += dZ;
                if(ooB(X)||ooB(Y)||ooB(Z))break;
                _x = x+X; _y=y+Y; _z=z+Z;
                let str = `${_x},${_y},${_z}`;
                oreOverrides.set(str,i);
                oreOverridesSet++;
            }
        }
    }
}

const generateTerrain = (x,y,z) => {
    genOreOverride(x,y,z);
    let fih=[];
    for(let i=0;i<16;i++){
        let rx = x+i;
        for(let k=0;k<16;k++){
            let rz = z+k;
            let EN = ((erosion.GetNoise(rx,rz)+1)/2),
                WMT = weirdMountThing.GetNoise(rx,rz),
                hWMT = 7*((heightWMT.GetNoise(rx,rz)+1)/2);
            for(let j=0;j<16;j++){
                let offsetValue = 16;
                if(WMT>0.72){
                    offsetValue += hWMT*Math.min(1, s((100/hWMT) * (WMT + -0.72)))
                }
                let ry=y+j;
                let noise = simplexD.GetNoise(rx,ry,rz) - ((ry-offsetValue) / Math.max(0.5,12*EN));
                let WN = worleyD.GetNoise(rx,rz)+1 + ((ry-offsetValue) / Math.max(0.5,12*EN));
                let blockPlaced = 0;
                let uP = "default"; // default for now, used palette
                let f = blockPalette[uP];
                let str = `${rx},${ry},${rz}`;
                if(noise>calcDensity(rx,ry,rz)){
                    if(getNoise(rx,ry+880,rz)<=calcDensity(rx,ry+880,rz))blockPlaced = 11;
                    if(getNoise(rx,ry+875,rz)<=calcDensity(rx,ry+875,rz))blockPlaced = 10;
                    if(getNoise(rx,ry+784,rz)<=calcDensity(rx,ry+784,rz))blockPlaced = 9;
                    if(getNoise(rx,ry+592,rz)<=calcDensity(rx,ry+592,rz))blockPlaced = 8;
                    if(getNoise(rx,ry+400,rz)<=calcDensity(rx,ry+400,rz))blockPlaced = 7;
                    if(getNoise(rx,ry+208,rz)<=calcDensity(rx,ry+208,rz))blockPlaced = f[3];
                    if(getNoise(rx,ry+21,rz)<=calcDensity(rx,ry+21,rz))blockPlaced = f[2];
                    for(let m=1;m<=8;m++){
                        if(getNoise(rx,ry+m,rz)<calcDensity(rx,ry+m,rz)){
                            blockPlaced = m===1 ? f[0] : m===8? f[2] : f[1];
                            break;
                        }
                    }
                    //if(WN>0.38)blockPlaced = 87;
                }
                if(oreOverrides.has(str) && oreBlockOverrides.includes(blockPlaced)){
                    blockPlaced = Number(oreOverrides.get(str))+((blockPlaced-6)*15);
                    //console.log(blockPlaced,ID_TO_BLOCK[blockPlaced],ry)
                    oreOverrides.delete(str);
                }
                let output = ry<-865?0:shouldBeCaveAir(rx,ry,rz)&&blockPlaced!==11?0:blockPlaced;
                //blockPlaced===86&&console.log(output,rx,ry,rz)
                fih.push(output)
            }
        }
    }
    return fih;
}

class Storage{
    constructor(data,blockData,info){
        this.info = info;
        this.data = data;
        this.blockData = blockData;
    }
}
let storage = {};


// register for world events
noa.world.on('worldDataNeeded', function (id, data, x, y, z) {
    //console.log(data.get(0,0,0))
    // `id` - a unique string id for the chunk
    // `data` - an `ndarray` of voxel ID data (see: https://github.com/scijs/ndarray)
    // `x, y, z` - world coords of the corner of the chunk
    let gih = generateTerrain(x,y,z);
    if(id in storage && storage[id]){
        let da = new View3duint16(storage[id].data,storage[id].info.shape);
        
    }
    for (var i = 0; i < data.shape[0]; i++) {
        for (var k = 0; k < data.shape[2]; k++) {
            for (var j = 0; j < data.shape[1]; j++) {
                let GI = i*256 + k*16 + j,
                    VI = gih[GI];
                /*
                var voxelName=ID_TO_BLOCK[voxelID];
                if(Object.keys(gens).includes(voxelName)){
                    let oreID=checkStoneT(x+i,y+j,z+k,...gei[voxelName]);
                    let oreN=ID_TO_BLOCK[oreID];
                    let genAmt=gens[voxelName][3];
                    for(let I=0;I<genAmt;I++){
                        let r1=(generateHash(`${x},${y},${z}|${seedNum}|${oreN}|${I}x`))%5,
                            r2=(generateHash(`${x},${y},${z}|${seedNum}|${oreN}|${I}z`))%5;
                        if(isStone.includes(noa.getBlock(x+i+r1,y+j,z+k+r2)))noa.setBlock(oreID,x+i+r1,y+j,z+k+r2);
                    }
                    return data.set(i,j,k,oreID);
                    //genFunc(x+i,y+j,z+k,checkStoneT(x+i,y+j,z+k,...gei[voxelName]),voxelName);
                }*/
                data.set(i, j, k, VI);
            }
        }
    }
    
    // tell noa the chunk's terrain data is now set
    storage[id]=new Storage(data.data,{},{
        shape:data.shape,
        stride:data.stride,
    });
    console.log(id,storage[id])
    noa.world.setChunkData(id, data)
});
noa.world.on("chunkBeingRemoved",(id,data,u)=>{
    console.log(data,data.data,)
    storage[id]=data.get();
})
/*
background-color:/#f25058aa/#555a;
      color:#eeeeee;
      border:5px solid /#ee2f45/#222;
*/
let selectedHotbarSlotI=0;
let accScroll=0;
let holdFire=!1;
let holdAltFire=!1;
let holdShift=!1;
let lastFire=Date.now();
let lastAltFire=Date.now();
let lastSFire=Date.now();
let lastSAltFire=Date.now();
const resetSlotOutline=z=>{
    for(let j=0;j<10;j++){
        let itemCSS=document.getElementById(`item`+j).style;
        itemCSS["background-color"]="#333a";
        itemCSS["color"]="#eee";
        itemCSS["border-color"]="#333";
    }
}
const visualSSlot=z=>{
    let itemCSS=document.getElementById(`item`+z).style;
    itemCSS["background-color"]="#d52045aa";
    itemCSS["border-color"]="#d52045";
}
let altKey=!1;
var itemI=[
    ["item0","item-c0","imgitem0","item-c0-i",],
    ["item1","item-c1","imgitem1","item-c1-i",],
    ["item2","item-c2","imgitem2","item-c2-i",],
    ["item3","item-c3","imgitem3","item-c3-i",],
    ["item4","item-c4","imgitem4","item-c4-i",],
    ["item5","item-c5","imgitem5","item-c5-i",],
    ["item6","item-c6","imgitem6","item-c6-i",],
    ["item7","item-c7","imgitem7","item-c7-i",],
    ["item8","item-c8","imgitem8","item-c8-i",],
    ["item9","item-c9","imgitem9","item-c9-i",],
];
// name:"dirt",amount:1,attributes:{}
let miningData = {
    mining: null,
    progress: 0,
    lastUpdate: Date.now(),
}
let playerInventory=[
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
    {},
]
const checkSlotsForCItem=(i,a,s)=>playerInventory.findIndex(j=>i?.name===j&&i?.amount<(s??256));
const getSlotsForCItem=(i,a,s)=>playerInventory.filter(j=>i?.name===j&&i?.amount<(s??256));
//selectedHotbarSlotI
const gSS=z=>playerInventory[selectedHotbarSlotI];//get selected slot
const giveItem=(i,a,s)=>{
    s=s??256;
    let given=0;
    let pC=playerInventory;
    for(let c=0;c<pC.length;c++){
        let isEmpty=Object.keys(pC[c]).length<=0;
        if(pC[c].name!==i&&!isEmpty)continue;
        if(a-given<=0)break;
        let ogAmt=pC[c].amount;
        let slotID=checkSlotsForCItem(i,a);
        let amtLeft=a-given,amtToGive=amtLeft;
        let fah=pC[c],amtCanFill=s-fah.amount;
        if(isEmpty){let amtToGive=Math.min(s,amtLeft);pC[c]={name:i,amount:amtToGive,attributes:{}};given+=amtToGive;continue;}        
        
        if(amtCanFill-amtToGive<0)amtToGive=amtCanFill;
        pC[c]={name:i,amount:amtToGive+ogAmt,attributes:{}};
        given+=amtToGive;
    }
    playerInventory=pC;
    return pC;
}
const invenCheck = z => {
    let pC=playerInventory;
    for(let c=0;c<pC.length;c++){
        if(Object.keys(pC[c]).length<=0)continue;
        if(pC[c].amount<=0)pC[c]={};
    }
    playerInventory=pC;
    return pC;
}
let cmds=document.getElementById("cmd-input")
const commands = {
    give(a){
        let item=a[1],amt=Number(a[2]);
        if(!(item in BLOCK_TO_ID))return;
        if(isNaN(amt) || amt < 1)return;
        giveItem(item,amt);
        cmds.value="";
    }
}
const enable = $ => {
    move.maxSpeed = 7.24824;
    move.jumpImpulse = 8;
    noa.inputs.disabled = !1;
}, disableI = $ => {
    noa.inputs.disabled = !0;
}, disableM = $ => {
    move.maxSpeed = 0;
    move.jumpImpulse = 0;
}, disableA = $ => (disableI(),disableM());
noa.entities.createComponent({name:"entityType",state:{type:"mesh"}})
noa.entities.createComponent({name:"itemData",state:{}})
var g=e.playerEntity,m=e.entities.getPositionData(g),fm=noa.entities.getPhysicsBody(g),d=m.width,f=m.height,z=e.rendering.getScene(),a=CreateBox("player-mesh",{},z);var move = e.entities.getMovement(g);
noa.entities.addComponent(g,"entityType",{type:"player"})
move.maxSpeed = 7.24824;move.running=!0;move.jumpImpulse=8;move.jumpTime=0;move.airJumps=0;
fm.friction=0.5;
move.standingFriction=0.96;
//move.runningFriction=0.99;
a.scaling.x=d;a.scaling.z=d;a.scaling.y=f;
a.material=e.rendering.makeStandardMaterial();e.entities.addComponent(g,e.entities.names.mesh,{mesh:a,offset:[0,f/2,0]});

noa.inputs.down.on('fire', function () {
    lastFire=Date.now();
    
    holdFire=!0;
})
noa.inputs.up.on("fire",()=>{
    holdFire=!1;
})
noa.inputs.bind('fire', 'KeyJ')
var pickedID=1;
var toggleCheck=!0;
// place some grass on right click
noa.inputs.down.on('mid-fire', function () {
    if(document.activeElement===cmds)return;
    if (noa.targetedBlock) {
        pickedID=noa.targetedBlock.blockID;
    }
})
noa.inputs.bind('mid-fire', 'KeyK')

noa.inputs.bind('zoom-out-on', 'KeyX')
noa.inputs.down.on('zoom-out-on', function () {
    if(document.activeElement===cmds)return;
    altKey=!0;
})

noa.inputs.up.on('zoom-out-on', function () {
    if(document.activeElement===cmds)return;
    altKey=!1;
})

noa.inputs.down.on('alt-fire', function () {
    if(document.activeElement===cmds)return;
    lastAltFire=Date.now();
    
    holdAltFire=!0;
    
})

noa.inputs.up.on("alt-fire",()=>{
    holdAltFire=!1;
    
})

// add a key binding for "E" to do the same as alt-fire
noa.inputs.bind('alt-fire', 'KeyE')

noa.inputs.bind('log-coords', 'KeyC')
noa.inputs.down.on('log-coords', function () {
    if(document.activeElement===cmds)return;
    console.log(noa.entities.getPosition(g),fm.velocity)
})

noa.inputs.bind("previous-block","KeyU");
noa.inputs.bind("next-block","KeyO");
noa.inputs.down.on('previous-block', function () {
    if(document.activeElement===cmds)return;
    pickedID=Math.max(1,pickedID-1)
})
noa.inputs.down.on('next-block', function () {
    if(document.activeElement===cmds)return;
    pickedID=Math.min(Object.keys(BLOCK_TO_ID).length,pickedID+1);
})
noa.inputs.bind("log-physics-body","KeyL");
noa.inputs.down.on("log-physics-body",()=>{
    if(document.activeElement===cmds)return;
    console.log(noa.entities.getPhysicsBody(g).friction)
})
noa.inputs.bind("toggle-check-place","KeyQ");
noa.inputs.down.on("toggle-check-place",()=>{
    if(document.activeElement===cmds)return;
    toggleCheck=!toggleCheck;
})

noa.inputs.bind("drop","KeyZ");
noa.inputs.down.on("drop",()=>{
    if(!playerInventory[selectedHotbarSlotI]?.name)return;
    let slotS = playerInventory[selectedHotbarSlotI];
    let mesh = CreateBox("item",{width:0.25,height:0.25,depth:0.25},noa.rendering.getScene())
    let eh = noa.entities.add(noa.camera.getPosition(),0.75,0.75,mesh,[0,0.125,0],!0,!1)
    playerInventory[selectedHotbarSlotI].amount--;
    let fe = noa.entities.getPhysicsBody(eh);
    noa.entities.addComponent(eh,"entityType",{type:"item"})
    noa.entities.addComponent(eh,"collideEntities")
    noa.entities.addComponent(eh,"itemData",{name:BLOCK_TO_ID[slotS.name],amount:1,spawnTime:Date.now(),})
    noa.entities.onPairwiseEntityCollision = ($,m) => {
        let fg, fh;
        if(noa.entities.getState($,"entityType")?.type==="player" || noa.entities.getState(m,"entityType")?.type==="player"){
            fg = $===g ? m : $;
            fh = $===fg? m : $;
            const itemD = noa.entities.getState(fg,"itemData");
            switch(noa.entities.getState(fg,"entityType").type){
                case "item":
                    if(Date.now()-itemD.spawnTime<400)return;
                    giveItem(ID_TO_BLOCK[itemD.name],itemD.amount);
                    noa.entities.deleteEntity(fg);
                    playAudio(audios.pickUp[0])
                break;
                default:break;
            }
        }
        if(noa.entities.getState($,"entityType")?.type==="item" || noa.entities.getState(m,"entityType")?.type==="item"){
            fg = $===g ? m : $;
            fh = $===fg? m : $;
            const itemD = noa.entities.getState(fg,"itemData");
            let pItemD = noa.entities.getState(fh,"itemData");
            switch(noa.entities.getState(fg,"entityType").type){
                case "item":
                    if(itemD.name!==pItemD.name)break;
                    //if(itemD.amount>256)break;
                    pItemD.amount+=itemD.amount;
                    pItemD.spawnTime=Date.now()-200;
                    console.log(pItemD,itemD,itemD.amount,Date.now())
                    noa.entities.addComponentAgain(fh,"itemData",pItemD);
                    let [x1,y1,z1]=noa.entities.getPosition(fg),[x2,y2,z2]=noa.entities.getPosition(fh);
                    noa.entities.setPosition(fh,lerp(x1,x2,0.5),lerp(y1,y2,0.5),lerp(z1,z2,0.5))
                    noa.entities.deleteEntity(fg);
                break;
                default:break;
            }
        }
    }
    console.log(noa.camera.getDirection())
    fe.applyImpulse(noa.camera.getDirection().map((i,z)=>(z===1?16:8)*i))
})
noa.inputs.bind("test1","KeyG");
noa.inputs.down.on("test1",()=>{
    if(document.activeElement===cmds)return;
    playerInventory=giveItem("dirt",256);
    console.log(playerInventory);
    let mesh = CreateBox("item",{width:0.3,height:0.3,depth:0.3},noa.rendering.getScene())
    noa.entities.add(noa.entities.getPosition(g),0.3,0.3,mesh,[0,0.15,0],!0,!1)
})

noa.inputs.bind("test2","KeyH");
noa.inputs.down.on("test2",()=>{
    if(document.activeElement===cmds)return;
    playerInventory=giveItem("dirt",9999);
    console.log(playerInventory);
})

noa.inputs.bind("test3","KeyY");
noa.inputs.down.on("test3",()=>{
    if(document.activeElement===cmds)return;
    playerInventory=giveItem("dirt",3);
    console.log(playerInventory);
})

noa.inputs.bind("mounts","KeyM");
noa.inputs.down.on("mounts",()=>{
    if(document.activeElement===cmds)return;
    let poh=noa.entities.getPosition(g);
    console.log(poh);
    noa.entities.setPosition(g,poh[0]*2,120,809);
})

noa.inputs.bind("jungle","KeyN");
noa.inputs.down.on("jungle",()=>{
    if(document.activeElement===cmds)return;
    noa.entities.setPosition(g,0,-824,0);
})

noa.inputs.bind("minus","KeyB");
noa.inputs.down.on("minus",()=>{
    /*let poh=noa.entities.getPosition(g);
    console.log(poh);
    noa.entities.setPosition(g,poh[0]*2,20,809);*/
})

noa.inputs.bind("plus","KeyG");
noa.inputs.down.on("plus",()=>{
    if(document.activeElement===cmds)return;
    let poh=noa.entities.getPosition(g);
    console.log(poh);
    noa.entities.setPosition(g,poh[0],-832,poh[2]);
})

noa.inputs.bind("fling","KeyF");
noa.inputs.down.on("fling",()=>{
    if(document.activeElement===cmds)return;
    fm.applyImpulse([0,15-fm.velocity[1],0]);
})
noa.inputs.bind("shift","Shift");
noa.inputs.down.on("shift",()=>{
    if(document.activeElement===cmds)return;
    console.log("I'm holding shift!");
})

/*cmds.addEventListener("keydown",e=>{
})*/
document.addEventListener("keydown",e=>{
    let n=Number(e.key)
    switch(e.key){
        case "t":
            if(e.metaKey||e.ctrlKey||e.altKey)return;
            cmds.focus();
            disableM();
        break;
        case "Enter":
            if(document.activeElement===cmds){
                let c=cmds.value;
                c=c.slice(1);
                console.log(c);
                let a=c.split(" ")
                console.log(a);
                if(a[0] in commands){
                    commands[a[0]](a)
                }
                cmds.blur();
                enable();
            }
        break;
    }
    if(!isNaN(n)&&e.key!==" "){
        selectedHotbarSlotI=(n+9)%10
        if(n===-1)selectedHotbarSlotI=9;
    }
})
let creative = !0;
// each tick, consume any scroll events and use them to zoom camera
      for(let yy in itemI){
        let j=itemI[yy];
        document.getElementById(j[0]).addEventListener("mousedown",i=>selectedHotbarSlotI=yy)
    }
/*
noa.on('tick', function (dt) {
    audioHistory=0;
    audioRequests=0;
    invenCheck();
    let vel=fm.velocity,speed=Math.sqrt(vel[0]**2 + vel[2]**2);
    let displayCoords=noa.entities.getPosition(g).map(i=>`/ ${Math.round(i*1e2)/1e2} `).join("").slice(1);
    let [px,py,pz]=noa.entities.getPosition(g)//.map(i=>Math.floor(i));
    let displayVel=``;
    //let getHilly=hillyness((px+offsetX)/featureScales.hillyness,(pz+offsetZ)/featureScales.hillyness),getTemp=temperature((px+offsetX)/featureScales.temperature,(pz+offsetZ)/featureScales.temperature),getHumid=humidity((px+offsetX)/featureScales.humidity,(pz+offsetZ)/featureScales.humidity),getPeculiarity=0, getCont = continentalness((px+offsetX)/featureScales.continentalness,(pz+offsetZ)/featureScales.continentalness),getForest=forest((px+offsetX)/featureScales.forest,(pz+offsetZ)/featureScales.forest);
    fm.velocity.forEach(i => displayVel+=`/ ${Math.round(i*1e4)/1e4} `);
    
    displayVel=displayVel.slice(1);
    /*Coordinates: X/Y/Z ${displayCoords}
    <br>Vel: X/Y/Z ${displayVel}<br>Speed: ${speed} b/s
    */
    document.getElementById("debug-seed").innerHTML=`Seed ${seedNum}`;
    document.getElementById("debug-coords").innerHTML=`${displayCoords}`;
    document.getElementById("debug-vel").innerHTML=`${displayVel}`;
    document.getElementById("debug-speed").innerHTML=`${Math.round(speed*1e4)/1e4} b/s`;
    document.getElementById("debug-d2").innerHTML = `D2: ${Math.round(1e4*calcDensity(px,py,pz))/1e4}`
    
    
    var scroll = noa.inputs.pointerState.scrolly
    if (scroll !== 0) {
        selectedHotbarSlotI=(selectedHotbarSlotI+((scroll > 0) ? 1 : -1))%10;
        /*accScroll+=scroll;*/
        if(selectedHotbarSlotI<0)selectedHotbarSlotI=9;
        if(altKey){
            noa.camera.zoomDistance += (scroll > 0) ? 1 : -1
            if (noa.camera.zoomDistance < 0) noa.camera.zoomDistance = 0
            if (noa.camera.zoomDistance > 10) noa.camera.zoomDistance = 10
        }
    }
    /*
    while(accScroll>200){
        accScroll-=200;
        selectedHotbarSlotI++;
        selectedHotbarSlotI=selectedHotbarSlotI%10;
        if(selectedHotbarSlotI<0)selectedHotbarSlotI=9;
    }*/
    
    for(let i in itemI){
        let j=itemI[i];
        let ja=playerInventory[i]?.name ?? "air";
        document.getElementById(j[2]).src=ja in BLOCK_DATA?BLOCK_DATA[ja].itemTexture:`https://l16-f516206700196.github.io/adamantine-craft/hello-world/textures/${playerInventory[i]?.name||"air"}.png`
        document.getElementById(j[3]).textContent=playerInventory[i]?.amount;
    }
    let ne=gSS()?.name
    pickedID=Object.keys(BLOCK_TO_ID).includes(ne)?BLOCK_TO_ID[ne]:0;
    
    if(holdFire){
        let fireCooldown=250-Math.min((Date.now()-lastFire)/10,200);
        if(!creative){
            if(noa.targetedBlock){
                var pos = noa.targetedBlock.position
                let isSame = miningData?.mining &&
                    miningData?.mining[0] === pos[0] &&
                    miningData?.mining[1] === pos[1] &&
                    miningData?.mining[2] === pos[2];

                console.log(miningData)
                var targetedBlockID=noa.targetedBlock.blockID;
                if(isSame){
                    miningData.progress+=Date.now()-miningData.lastUpdate;
                }else{
                    miningData.progress = 0;
                    miningData.mining=[...pos];
                    miningData.block = targetedBlockID;
                }
                let Mb = miningData?.block in ID_TO_BLOCK ? ID_TO_BLOCK[miningData?.block] : null;
                if(Mb && miningData.progress > (Mb in BLOCK_DATA?BLOCK_DATA[Mb].ttb:1e3)){
                    playBlockSound(miningData.block);
                    noa.setBlock(0, ...pos)
                    let mesh = CreateBox("item",{width:0.25,height:0.25,depth:0.25},noa.rendering.getScene())
                    let eh = noa.entities.add(pos.map(i=>i+.5),0.75,0.75,mesh,[0,0.125,0],!0,!1)
                    let fe = noa.entities.getPhysicsBody(eh);
                    noa.entities.addComponent(eh,"entityType",{type:"item"})
                    noa.entities.addComponent(eh,"collideEntities")
                    noa.entities.addComponent(eh,"itemData",{name:miningData.block,amount:1,spawnTime:Date.now(),})
                    noa.entities.onPairwiseEntityCollision = ($,m) => {
                        let fg, fh;
                        if(noa.entities.getState($,"entityType")?.type==="player" || noa.entities.getState(m,"entityType")?.type==="player"){
                            fg = $===g ? m : $;
                            fh = $===fg? m : $;
                            const itemD = noa.entities.getState(fg,"itemData");
                            switch(noa.entities.getState(fg,"entityType").type){
                                case "item":
                                    if(Date.now()-itemD.spawnTime<400)return;
                                    giveItem(ID_TO_BLOCK[itemD.name],itemD.amount);
                                    noa.entities.deleteEntity(fg);
                                    playAudio(audios.pickUp[0])
                                break;
                                default:break;
                            }
                        }
                        if(noa.entities.getState($,"entityType")?.type==="item" || noa.entities.getState(m,"entityType")?.type==="item"){
                            fg = $===g ? m : $;
                            fh = $===fg? m : $;
                            const itemD = noa.entities.getState(fg,"itemData");
                            let pItemD = noa.entities.getState(fh,"itemData");
                            switch(noa.entities.getState(fg,"entityType").type){
                                case "item":
                                    if(itemD.name!==pItemD.name)break;
                                    //if(itemD.amount>256)break;
                                    pItemD.amount+=itemD.amount;
                                    pItemD.spawnTime=Date.now()-200;
                                    console.log(pItemD,itemD,itemD.amount,Date.now())
                                    noa.entities.addComponentAgain(fh,"itemData",pItemD);
                                    let [x1,y1,z1]=noa.entities.getPosition(fg),[x2,y2,z2]=noa.entities.getPosition(fh);
                                    noa.entities.setPosition(fh,lerp(x1,x2,0.5),lerp(y1,y2,0.5),lerp(z1,z2,0.5))
                                    noa.entities.deleteEntity(fg);
                                break;
                                default:break;
                            }
                        }
                    }
                    fe.gravityMultiplier = 5;
                    fe.applyImpulse([2*(-1+(2*nHFXYZ(pos[0]*505129,pos[1],pos[2]))),6,2*(-1+(2*nHFXYZ(pos[0],pos[1],pos[2]*295439)))]);
                }
            }/*else{
                miningData.progress = 0;
                miningData.mining = null;
                miningData.block = null;
            }*/
           miningData.lastUpdate = Date.now();
        }
        if(creative&&Date.now()-lastSFire>fireCooldown){
            if (noa.targetedBlock) {
                var pos = noa.targetedBlock.position
                var targetedBlockID=noa.targetedBlock.blockID;
                playBlockSound(targetedBlockID);
                noa.setBlock(0, ...pos)
                let mesh = CreateBox("item",{width:0.25,height:0.25,depth:0.25},noa.rendering.getScene())
                let eh = noa.entities.add(pos.map(i=>i+.5),0.75,0.75,mesh,[0,0.125,0],!0,!1)
                let fe = noa.entities.getPhysicsBody(eh);
                noa.entities.addComponent(eh,"entityType",{type:"item"})
                noa.entities.addComponent(eh,"collideEntities")
                noa.entities.addComponent(eh,"itemData",{name:targetedBlockID,amount:1,spawnTime:Date.now(),})
                noa.entities.onPairwiseEntityCollision = ($,m) => {
                    let fg, fh;
                    if(noa.entities.getState($,"entityType")?.type==="player" || noa.entities.getState(m,"entityType")?.type==="player"){
                        fg = $===g ? m : $;
                        fh = $===fg? m : $;
                        const itemD = noa.entities.getState(fg,"itemData");
                        switch(noa.entities.getState(fg,"entityType").type){
                            case "item":
                                if(Date.now()-itemD.spawnTime<400)return;
                                giveItem(ID_TO_BLOCK[itemD.name],itemD.amount);
                                noa.entities.deleteEntity(fg);
                                playAudio(audios.pickUp[0])
                            break;
                            default:break;
                        }
                    }
                    if(noa.entities.getState($,"entityType")?.type==="item" || noa.entities.getState(m,"entityType")?.type==="item"){
                        fg = $===g ? m : $;
                        fh = $===fg? m : $;
                        const itemD = noa.entities.getState(fg,"itemData");
                        let pItemD = noa.entities.getState(fh,"itemData");
                        switch(noa.entities.getState(fg,"entityType").type){
                            case "item":
                                if(itemD.name!==pItemD.name)break;
                                //if(itemD.amount>256)break;
                                pItemD.amount+=itemD.amount;
                                pItemD.spawnTime=Date.now()-200;
                                console.log(pItemD,itemD,itemD.amount,Date.now())
                                noa.entities.addComponentAgain(fh,"itemData",pItemD);
                                let [x1,y1,z1]=noa.entities.getPosition(fg),[x2,y2,z2]=noa.entities.getPosition(fh);
                                noa.entities.setPosition(fh,lerp(x1,x2,0.5),lerp(y1,y2,0.5),lerp(z1,z2,0.5))
                                noa.entities.deleteEntity(fg);
                            break;
                            default:break;
                        }
                    }
                }
                fe.gravityMultiplier = 5;
                fe.applyImpulse([2*(-1+(2*nHFXYZ(pos[0]*505129,pos[1],pos[2]))),6,2*(-1+(2*nHFXYZ(pos[0],pos[1],pos[2]*295439)))]);
                //giveItem(ID_TO_BLOCK[targetedBlockID],1)
            }
            lastSFire=Date.now();
        }
    }else{
        miningData.progress = 0;
        miningData.lastUpdate = Date.now();
        miningData.mining = null;
        miningData.block = null;
    }
    if(holdAltFire){
        let altFireCooldown=250-Math.min((Date.now()-lastAltFire)/10,200);
        if(Date.now()-lastSAltFire>altFireCooldown){
            if (noa.targetedBlock) {
                var pos = noa.targetedBlock.adjacent
                
                if(toggleCheck){
                    if(!noa.entities.isTerrainBlocked(pos[0], pos[1], pos[2])){
                        playBlockSound(pickedID);
                    }
                }else{
                    playBlockSound(pickedID);
                }
                if(!/*noa.entities.isTerrainBlocked(...pos)*/!1){
                    noa.setBlock(pickedID, pos[0], pos[1], pos[2]);
                    if(`amount` in playerInventory[selectedHotbarSlotI])playerInventory[selectedHotbarSlotI].amount-=1;
                    invenCheck();
                }
            }
            lastSAltFire=Date.now();
            
        }
    }
    

    resetSlotOutline();
    visualSSlot(selectedHotbarSlotI);
    
})
*/
