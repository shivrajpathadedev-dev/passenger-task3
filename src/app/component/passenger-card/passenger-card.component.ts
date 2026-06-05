import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { Ipasschild, Ipassenger } from 'src/app/model/passenger';
import { PassengerService } from 'src/app/service/passenger.service';
import { SnackbarService } from 'src/app/service/snackbar.service';

@Component({
  selector: 'app-passenger-card',
  templateUrl: './passenger-card.component.html',
  styleUrls: ['./passenger-card.component.scss']
})
export class PassengerCardComponent implements OnInit {
isineditmode:boolean=false
@Input() passobj!:Ipassenger
@ViewChild('fullname') fullname!:ElementRef
  constructor(
    private _passengerservice:PassengerService,
    private _snackbar:SnackbarService
  ) { }

  ngOnInit(): void {
  }

onremove(id:string){
   this._passengerservice.removepassenger(id).subscribe(res=>{
    this._snackbar.opensnackbar(res.msg)
   })
}

  onupdate(){
this.passobj.fullname=this.fullname.nativeElement.value
this._passengerservice.updatepassenger(this.passobj)
this.isineditmode=false
  }

}
