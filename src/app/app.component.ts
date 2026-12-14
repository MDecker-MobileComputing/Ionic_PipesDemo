import { Component } from '@angular/core';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {

  protected readonly appPages = [
    { title: 'Groß-/Kleinschreibung (Standard)' , url: '/seite1', icon: 'funnel' },
    { title: 'Datumsformatierung (Standard)'    , url: '/seite2', icon: 'funnel' },
    { title: 'Promise auflösen (Standard)'      , url: '/seite3', icon: 'funnel' },
    { title: 'Array-Promise auflösen (Standard)', url: '/seite4', icon: 'funnel' },
    { title: 'String-Länge (Custom)'            , url: '/seite5', icon: 'funnel' },
    { title: 'Prozentwert (Custom)'             , url: '/seite6', icon: 'funnel' },
  ];

}
