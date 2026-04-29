import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  computer:string=''
  result:string=''
  num:number=0

  MyFun(user:any){
    this.num=Math.random()
    console.log(Math.random)
    this.num=this.num*100
    
    if(this.num>=0 && this.num<33){
      this.computer='paper'
    }
    else if(this.num>=33 && this.num<66){
      this.computer='rock'
    }
    else{
      this.computer='scissor'
    } 

    if(user==this.computer){
      this.result='Game has been drawn'
    }
    else if((user=='rock' && this.computer=='paper')){
      this.result='Computer wins'
    }
    else if((user=='rock' && this.computer=='scissor')){
      this.result='You have won  game'
    }
    else if((user=='paper' && this.computer=='scissor')){
      this.result='Computer wins'
    }
    else if((user=='paper' && this.computer=='rock')){
      this.result='You have won  game'
    }
    else if((user=='scissor' && this.computer=='rock')){
      this.result='Computer wins'
    }
    else if((user=='scissor' && this.computer=='paper')){
      this.result='You have won  game'
    } 
  }
}
