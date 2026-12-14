import { Component } from '@angular/core';

/**
 * Offizielle Doku zu den in Angular eingebauten Pipes: https://angular.io/guide/pipes
 * <br><br>
 *
 * Doku zu den hier verwendeten Pipes:
 * * `UpperCasePipe`: https://angular.io/api/common/UpperCasePipe
 * * `LowerCasePipe`: https://angular.io/api/common/LowerCasePipe
 * * `TitleCasePipe`: https://angular.io/api/common/TitleCasePipe
 */
@Component({
  selector: 'app-seite1',
  templateUrl: 'seite1.page.html',
  styleUrls: ['seite1.page.scss'],
  standalone: false,
})
export class Seite1Page {

  /** Inhalt dieser Member-Variable wird über Interpolation mit/ohne Pipes dargestellt. */
  public vorUndNachname = "Max MacCrazy";

}

