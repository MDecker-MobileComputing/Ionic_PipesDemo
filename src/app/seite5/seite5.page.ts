import { Component } from '@angular/core';

@Component({
  selector: 'app-seite5',
  templateUrl: './seite5.page.html',
  styleUrls: ['./seite5.page.scss'],
  standalone: false,
})
export class Seite5Page {

  /**
   * Inhalt dieser Member-Variable wird über Interpolation mit/ohne Pipes dargestellt.
   *
   * Quelle: https://www.heise.de/newsticker/meldung/Das-Pferd-frisst-keinen-Gurkensalat-45602.html
   */
  public einSatz = "Das Pferd frisst keinen Gurkensalat.";

}
