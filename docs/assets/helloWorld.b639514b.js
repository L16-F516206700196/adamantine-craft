import {E as re} from "./index.ad93962a.js";
import {b as oe} from "./babylon.39bd9ef3.js";
var ie = {
    debug: !0,
    showFPS: !0,
    chunkSize: 16,
    chunkAddDistance: 5,
    chunkRemoveDistance: 7,
    playerWidth: .5,
    playerHeight: 1.75,
    texturePath: "textures/"
}
  , e = new re(ie)
  , w = [];
for (let t = 0; t < 256; t++)
    w.push(t);
let M = 0
  , p = 16
  , y = 4;
const i = .7071067811865476
  , ne = [[1, 0], [-1, 0], [0, 1], [0, -1], [i, i], [-i, i], [i, -i], [-i, -i]]
  , se = [[i, i, 0], [-i, i, 0], [i, -i, 0], [-i, -i, 0], [0, i, i], [0, -i, i], [0, i, -i], [0, -i, -i], [i, 0, i], [i, 0, -i], [-i, 0, i], [-i, 0, -i]];
let z = .64
  , A = .066;
const I = (t, r, o) => t[0] * r + t[1] * o
  , f = (t, r, o, n) => t[0] * r + t[1] * o + t[2] * n
  , R = t => 6 * t ** 5 - 15 * t ** 4 + 10 * t ** 3
  , m = (t, r, o) => t + (r - t) * o
  , ae = (t, r, o) => {
    let n = Math.max(0, Math.min(1, (o - t) / (r - t)));
    return 6 * n ** 5 - 15 * n ** 4 + 10 * n ** 3
}
  , v = t => {
    let r = 2166136261;
    for (let o = 0; o < t.length; o++)
        r ^= t[o].charCodeAt(),
        r = Math.imul(r, 16777619);
    return r
}
  , le = t => (t ^= t << 13,
t ^= t >>> 7,
t ^= t << 17,
(t >>> 0) / 4294967295);
for (let t = 256; t > 0; t--) {
    let r = Math.floor(le(v(`${M}|${t}`)) * t);
    [w[t],w[r]] = [w[r], w[t]]
}
const K = (t, r) => {
    let o = Math.abs(v(`${t},${r}|${M}`));
    return ne[o & 7]
}
  , k = (t, r, o) => {
    let n = Math.abs(v(`${t},${r},${o}|${M}`));
    return se[n % 12]
}
  , $ = (t, r) => {
    let o = Math.floor(t)
      , n = o + 1
      , l = Math.floor(r)
      , s = l + 1
      , a = t - o
      , d = r - l
      , h = R(a)
      , _ = R(d)
      , c = I(K(o, l), a, d)
      , u = I(K(n, l), a - 1, d)
      , B = I(K(o, s), a, d - 1)
      , D = I(K(n, s), a - 1, d - 1)
      , S = m(c, u, h)
      , T = m(B, D, h);
    return m(S, T, _)
}
  , L = (t, r, o) => {
    let n = Math.floor(t)
      , l = n + 1
      , s = Math.floor(r)
      , a = s + 1
      , d = Math.floor(o)
      , h = d + 1
      , _ = t - n
      , c = r - s
      , u = o - d
      , B = R(_)
      , D = R(c)
      , S = R(u)
      , T = f(k(n, s, d), _, c, u)
      , O = f(k(l, s, d), _ - 1, c, u)
      , J = f(k(n, a, d), _, c - 1, u)
      , G = f(k(l, a, d), _ - 1, c - 1, u)
      , N = f(k(n, s, h), _, c, u - 1)
      , V = f(k(l, s, h), _ - 1, c, u - 1)
      , W = f(k(n, a, h), _, c - 1, u - 1)
      , Q = f(k(l, a, h), _ - 1, c - 1, u - 1)
      , q = m(T, O, B)
      , X = m(J, G, B)
      , Y = m(N, V, B)
      , Z = m(W, Q, B)
      , ee = m(q, X, D)
      , te = m(Y, Z, D);
    return m(ee, te, S)
}
  , de = (t, r, o) => {
    let n = t / p
      , l = r / p
      , s = o / p;
    return L(n / 16, l / 24, s / 16) * (p / y) / 16 + L(n / 8, l / 12, s / 8) * (p / y) / 8 + L(n / 3, l / 4.5, s / 3) * (p / y) / 4 + L(n / 1, l / 1.5, s / 1) * (p / y) / 8
}
  , ge = (t, r, o) => {
    let a = de(t * 1, r * 1, o * 1);
    a += 9 / 8,
    a /= 9 / 4;
    const d = ae(z - A, z + A, a);
    let h = t / p
      , _ = r / p
      , c = o / p
      , u = L(h / 12, _ / 12, c / 12) * (p / y / 8);
    return u += 11 / 32,
    u *= 16 / 11,
    d > .5 && u > .12
}
;
let E = {
    coal_ore: [-240, -16, 5],
    iron_ore: [-240, -32, 4.5],
    gold_ore: [-240, -64, 4],
    titanium_ore: [-240, -96, 3],
    sapphire_ore: [-240, -112, 3],
    diamond_ore: [-240, -128, 2],
    emerald_ore: [-272, -192, 1.5],
    adamantine_ore: [-384, -256, 1]
};
const P = {
    dirt: 1,
    grass_block_top: 2,
    stone: 3,
    depthstone: 4,
    bedrock: 5,
    coal_ore: 6,
    iron_ore: 7,
    gold_ore: 8,
    titanium_ore: 9,
    sapphire_ore: 10,
    diamond_ore: 11,
    depthstone_coal_ore: 12,
    depthstone_iron_ore: 13,
    depthstone_gold_ore: 14,
    depthstone_titanium_ore: 15,
    depthstone_sapphire_ore: 16,
    depthstone_diamond_ore: 17,
    depthstone_emerald_ore: 18,
    depthstone_adamantine_ore: 19,
    underworld_stone: 20,
    underworld_stone_emerald_ore: 21,
    underworld_stone_adamantine_ore: 22
};
e.registry.registerMaterial("dirt", {
    textureURL: "/dirt.png"
});
e.registry.registerMaterial("grass_block_top", {
    textureURL: "/grass_block_top.png"
});
e.registry.registerMaterial("stone", {
    textureURL: "/stone.png"
});
e.registry.registerMaterial("depthstone", {
    textureURL: "/depthstone.png"
});
e.registry.registerMaterial("bedrock", {
    textureURL: "/bedrock.png"
});
e.registry.registerMaterial("coal_ore", {
    textureURL: "/coal_ore.png"
});
e.registry.registerMaterial("iron_ore", {
    textureURL: "/iron_ore.png"
});
e.registry.registerMaterial("gold_ore", {
    textureURL: "/gold_ore.png"
});
e.registry.registerMaterial("titanium_ore", {
    textureURL: "/titanium_ore.png"
});
e.registry.registerMaterial("sapphire_ore", {
    textureURL: "/sapphire_ore.png"
});
e.registry.registerMaterial("diamond_ore", {
    textureURL: "/diamond_ore.png"
});
e.registry.registerMaterial("depthstone_coal_ore", {
    textureURL: "/depthstone_coal_ore.png"
});
e.registry.registerMaterial("depthstone_iron_ore", {
    textureURL: "/depthstone_iron_ore.png"
});
e.registry.registerMaterial("depthstone_gold_ore", {
    textureURL: "/depthstone_gold_ore.png"
});
e.registry.registerMaterial("depthstone_titanium_ore", {
    textureURL: "/depthstone_titanium_ore.png"
});
e.registry.registerMaterial("depthstone_sapphire_ore", {
    textureURL: "/depthstone_sapphire_ore.png"
});
e.registry.registerMaterial("depthstone_diamond_ore", {
    textureURL: "/depthstone_diamond_ore.png"
});
e.registry.registerMaterial("depthstone_emerald_ore", {
    textureURL: "/depthstone_emerald_ore.png"
});
e.registry.registerMaterial("depthstone_adamantine_ore", {
    textureURL: "/depthstone_adamantine_ore.png"
});
e.registry.registerMaterial("underworld_stone", {
    textureURL: "/underworld_stone.png"
});
e.registry.registerMaterial("underworld_stone_emerald_ore", {
    textureURL: "/underworld_stone_emerald_ore.png"
});
e.registry.registerMaterial("underworld_stone_adamantine_ore", {
    textureURL: "/underworld_stone_adamantine_ore.png"
});
var _e = e.registry.registerBlock(1, {
    material: "dirt"
})
  , ce = e.registry.registerBlock(2, {
    material: "grass_block_top"
})
  , pe = e.registry.registerBlock(3, {
    material: "stone"
})
  , ue = e.registry.registerBlock(4, {
    material: "depthstone"
})
  , he = e.registry.registerBlock(5, {
    material: "bedrock"
});
e.registry.registerBlock(6, {
    material: "coal_ore"
});
e.registry.registerBlock(7, {
    material: "iron_ore"
});
e.registry.registerBlock(8, {
    material: "gold_ore"
});
e.registry.registerBlock(9, {
    material: "titanium_ore"
});
e.registry.registerBlock(10, {
    material: "sapphire_ore"
});
e.registry.registerBlock(11, {
    material: "diamond_ore"
});
e.registry.registerBlock(12, {
    material: "depthstone_coal_ore"
});
e.registry.registerBlock(13, {
    material: "depthstone_iron_ore"
});
e.registry.registerBlock(14, {
    material: "depthstone_gold_ore"
});
e.registry.registerBlock(15, {
    material: "depthstone_titanium_ore"
});
e.registry.registerBlock(16, {
    material: "depthstone_sapphire_ore"
});
e.registry.registerBlock(17, {
    material: "depthstone_diamond_ore"
});
e.registry.registerBlock(18, {
    material: "depthstone_emerald_ore"
});
e.registry.registerBlock(19, {
    material: "depthstone_adamantine_ore"
});
var me = e.registry.registerBlock(20, {
    material: "underworld_stone"
});
e.registry.registerBlock(21, {
    material: "underworld_stone_emerald_ore"
});
e.registry.registerBlock(22, {
    material: "underworld_stone_adamantine_ore"
});
function ye(t, r, o, n) {
    let l = Math.round(n);
    if (r < -384)
        return 0;
    if (r === -384)
        return he;
    if (ge(t, r, o) && r < l)
        return 0;
    for (let s of Object.keys(E)) {
        let a = E[s];
        if (Math.abs(v(`${t},${r},${o}|${M}|${s}`)) % 16384 <= a[2] * 4 && r >= a[0] && r <= a[1])
            return r < -256 + v(`${t},${r},${o}|${M}|underworld_stone`) % 3 ? P[`underworld_stone_${s}`] : r < -128 + v(`${t},${r},${o}|${M}|depthstone`) % 3 ? P[`depthstone_${s}`] : P[s]
    }
    return r < -256 + v(`${t},${r},${o}|${M}|underworld_stone`) % 3 ? me : r < -128 + v(`${t},${r},${o}|${M}|depthstone`) % 3 ? ue : r < l - 5 ? pe : r < l - 1 ? _e : r < l ? ce : 0
}
e.world.on("worldDataNeeded", function(t, r, o, n, l) {
    for (var s = 0; s < r.shape[0]; s++)
        for (var a = 0; a < r.shape[2]; a++) {
            let _ = (o + s) / p
              , c = (l + a) / p
              , u = $(_, c) * (p / y) + $(_ / 2, c / 2) * (p / y) / 2 + $(_ / 4, c / 4) * (p / y) / 4 + $(_ / 8, c / 8) * (p / y) / 8 + $(_ / 16, c / 16) * (p / y) / 16;
            for (var d = 0; d < r.shape[1]; d++) {
                var h = ye(o + s, n + d, l + a, u);
                r.set(s, d, a, h)
            }
        }
    e.world.setChunkData(t, r)
});
var U = e.playerEntity
  , F = e.entities.getPositionData(U)
  , j = F.width
  , H = F.height
  , b = e.entities.getMovement(U);
b.maxSpeed = 7.2;
b.running = !0;
b.jumpImpulse = 84 / 11;
b.moveForce = 60;
b.jumpTime = 0;
b.airJumps = 0;
e.entities.getPhysicsBody(U).airDrag = .1;
e.entities.getPhysicsBody(U).friction = 60;
var fe = e.rendering.getScene()
  , C = oe.CreateBox("player-mesh", 1, fe);
C.scaling.x = j;
C.scaling.z = j;
C.scaling.y = H;
e.entities.addComponent(U, e.entities.names.mesh, {
    mesh: C,
    offset: [0, H / 2, 0]
});
e.inputs.down.on("fire", function() {
    if (e.targetedBlock) {
        var t = e.targetedBlock.position;
        e.setBlock(0, t[0], t[1], t[2])
    }
});
e.inputs.bind("fire", "KeyJ");
var x = 1;
e.inputs.down.on("mid-fire", function() {
    e.targetedBlock && (x = e.targetedBlock.blockID)
});
e.inputs.bind("mid-fire", "KeyK");
e.inputs.down.on("alt-fire", function() {
    if (e.targetedBlock) {
        var t = e.targetedBlock.adjacent;
        e.setBlock(x, t[0], t[1], t[2])
    }
});
e.inputs.bind("alt-fire", "KeyE");
e.inputs.bind("log-coords", "KeyC");
e.inputs.down.on("log-coords", function() {
    console.log(e.entities.getPosition(U))
});
e.inputs.bind("previous-block", "KeyU");
e.inputs.bind("next-block", "KeyO");
e.inputs.down.on("previous-block", function() {
    x = Math.max(1, x - 1)
});
e.inputs.down.on("next-block", function() {
    x = Math.min(Object.keys(P).length, x + 1)
});
e.inputs.bind("log-physics-body", "KeyL");
e.inputs.down.on("log-physics-body", () => {
    console.log(e.entities.getPhysics(U))
}
);
e.on("tick", function(t) {
    var r = e.inputs.state.scrolly;
    r !== 0 && (e.camera.zoomDistance += r > 0 ? 1 : -1,
    e.camera.zoomDistance < 0 && (e.camera.zoomDistance = 0),
    e.camera.zoomDistance > 10 && (e.camera.zoomDistance = 10))
});
