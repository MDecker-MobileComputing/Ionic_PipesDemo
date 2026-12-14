import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Seite5Page } from './seite5.page';
import { Seite5PageModule } from './seite5.module';

describe('Seite5Page', () => {
  let component: Seite5Page;
  let fixture: ComponentFixture<Seite5Page>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Seite5PageModule],
    }).compileComponents();
    fixture = TestBed.createComponent(Seite5Page);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('renders the trimmed string and length, including with uppercase', () => {
    component.einSatz = '  Hallo Welt  ';
    fixture.detectChanges();

    const headings: NodeListOf<HTMLHeadingElement> = fixture.nativeElement.querySelectorAll('h2');
    expect(headings[1].textContent).toContain('Hallo Welt (10)');
    expect(headings[2].textContent).toContain('HALLO WELT (10)');
  });
});
