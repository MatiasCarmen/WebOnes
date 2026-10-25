import { LoaderDirective } from './loader.directive';
import { ElementRef } from '@angular/core';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { TestBed } from '@angular/core/testing';

describe('LoaderDirective', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [RouterTestingModule]
    });
  });

  it('should create an instance', () => {
    const directive = new LoaderDirective(
      TestBed.inject(Router),
      new ElementRef(document.createElement('div'))
    );

    expect(directive).toBeTruthy();
  });
});
