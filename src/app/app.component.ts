import { AfterViewInit, Component, OnInit  } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { CustomToastrService, ToastrMessageType, ToastrOptions, ToastrPosition } from './services/ui/custom-toastr.service';
import { Position } from './services/admin/alertify.service';

declare var $: any;

@Component({
 selector: 'app-root',
 templateUrl: './app.component.html',
 styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
 title = 'ETicaretClient';
   constructor(){}
 
   ngOnInit(): void {
   
  }
}
