const calculateDistance = require("./geo");

const start = [48.8566, 2.3522]; // Paris
const end = [51.5074, -0.1278]; // Londres


test("La distance entre deux points identiques retourne exactement 0", ()=>{
    expect(calculateDistance(start,start)).toBe(0);
})

test("La distance entre Paris et Londres est proche de 343556 mètres", ()=>{
    expect(calculateDistance(start, end)).toBeCloseTo(343556,0.2);
})

test("Une erreur est attendue si les coordonnées start et end ne sont pas des tableaux.", ()=>{
    expect(() =>{
        calculateDistance(1, end)
    }).toThrow()
    expect(()=>{
        calculateDistance(start, "truc")
    }).toThrow()
     expect(()=>{
        calculateDistance("truc", null)
    }).toThrow()
     expect(()=>{
        calculateDistance(1, 2)
    }).toThrow()
})

test("Une erreur est attendue si les valeurs des tableaux start et end ne sont pas des nombres.", ()=>{
expect(() =>{
        calculateDistance(["mot","non"],[null,-10])
    }).toThrow()
})