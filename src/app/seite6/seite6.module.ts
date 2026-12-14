import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular/lazy';

import { Seite6PageRoutingModule } from './seite6-routing.module';

import { Seite6Page } from './seite6.page';

import { StringMitLaengePipePipe } from '../string-mit-laenge-pipe';
import { ProzentwertPipe } from '../prozentwert-pipe';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    StringMitLaengePipePipe,
    ProzentwertPipe,
    Seite6PageRoutingModule
  ],
  declarations: [Seite6Page]
})
export class Seite6PageModule {}
