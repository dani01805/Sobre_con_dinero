export default class Cl_proceso{
  constructor(){
    this.acTotalSobre= 0;
  }
  procesarSobre(s){
    this.acTotalSobre += s.totalSobre()
  }
  totalDeTodoSobre(){
    return this.acTotalSobre;
  }
}