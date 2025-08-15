import { Component, OnInit } from '@angular/core';
import { AlertifyService, MessageType, Position } from '../../../services/admin/alertify.service';
import { BaseComponent, SpinnerType } from '../../../base/base.component';
import { NgxSpinnerService } from 'ngx-spinner';


@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent extends BaseComponent implements OnInit {
  constructor(private alertify : AlertifyService , spinner : NgxSpinnerService){
    super(spinner)
  }
  
  ngOnInit(): void {
    this.showSpinner(SpinnerType.BallCaleMultiple)
  }

  m(){
    this.alertify.message("merhaba",{
      messageType :MessageType.Success,
      delay : 1,
      position : Position.BottomRight
    } )
  }
  d(){
    this.alertify.dismiss();
  }

}
  