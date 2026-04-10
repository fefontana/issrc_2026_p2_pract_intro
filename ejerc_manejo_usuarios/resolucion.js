class Persona {
  constructor(nombre, edad) {
    this.nombre = nombre;
    this.edad = edad;
  }

  saludar() {
    console.log(`Hola, soy ${this.nombre} y tengo ${this.edad} años.`);
  }
}

const juan = new Persona("Juan", 30);
juan.saludar(); // "Hola, soy Juan y tengo 30 años."