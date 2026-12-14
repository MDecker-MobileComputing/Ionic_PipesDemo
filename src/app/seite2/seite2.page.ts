import { Component } from '@angular/core';

@Component({
  selector: 'app-seite2',
  templateUrl: './seite2.page.html',
  styleUrls: ['./seite2.page.scss'],
  standalone: false,
})
export class Seite2Page {

  /** Datum von heute; Inhalt dieser Member-Variable wird über Interpolation mit/ohne Pipes dargestellt. */
  public aktuellesDatum = Date.now();

}
