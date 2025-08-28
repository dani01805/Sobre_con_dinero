export default class Cl_sobre {
  constructor(valor,cantidad) {
    this.valor = valor;
    this.cantidad = cantidad;
  }
  set valor(valor){
    this._valor = +valor;
  }
  get valor(){
    return this._valor;
  }
    set cantidad (cantidad){
    this._cantidad= +cantidad;
  }
  get cantidad(){
    return this._cantidad;
  }
  totalSobre(){
    return this.valor * this.cantidad;
  }
}
