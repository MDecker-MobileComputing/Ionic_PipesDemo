import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Seite6Page } from './seite6.page';
import { Seite6PageModule } from './seite6.module';

describe('Seite6Page', () => {
  let component: Seite6Page;
  let fixture: ComponentFixture<Seite6Page>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Seite6PageModule],
    }).compileComponents();
    fixture = TestBed.createComponent(Seite6Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders percentage values with and without arguments', () => {
    const headings: NodeListOf<HTMLHeadingElement> = fixture.nativeElement.querySelectorAll('h2');
    expect(headings[1].textContent).toContain('42%');
    expect(headings[2].textContent).toContain('200%');
    expect(headings[3].textContent).toContain('16.5%');
    expect(headings[4].textContent).toContain('16.47%');
  });
});
