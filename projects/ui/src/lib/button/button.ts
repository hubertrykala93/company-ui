import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Button as PrimeNgButton } from 'primeng/button';

@Component({
  selector: 'ui-button',
  imports: [PrimeNgButton],
  templateUrl: './button.html',
  styleUrl: './button.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Button {
  public readonly label = input('')

}
