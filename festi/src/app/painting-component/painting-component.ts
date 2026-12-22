/*
* File: painting-component.ts
* Author: Saryeddine Zena
* Copyright: 2026, Saryeddine Zena
* Date: 2026-12-22
* Github: https://github.com/zenasary
* Licenc: MIT
*/

import { Component, inject, signal } from '@angular/core';
import { PaintingService } from '../shared/painting-service';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-painting-component',
  styleUrl: './painting-component.css',
  templateUrl: './painting-component.html',
})
export class PaintingComponent {
  paintingService = inject(PaintingService)
  builder = inject(FormBuilder)

  paintingList = signal<any[]>([])
  isModalVisible = false

  paintingForm = this.builder.group({
    title: [''],
    artist: [''],
    creation_year: [''],
    medium: ['']
  })

  ngOnInit() {
    this.getPaintings()
  }

  getPaintings() {
    this.paintingService.findAll().subscribe({
      next: (res: any) => {
        console.log(res.data)
        this.paintingList.set(res.data)
      },
      error: () => {}
    })
  }

  save() {
    this.createPainting()
  }

  createPainting() {
    console.log('működik...')
    console.log(this.paintingForm.value)
    this.paintingService.create(this.paintingForm.value).subscribe({
      next: (res: any) => {
        console.log(res)
        if (res.success) {
          Swal.fire({
            title: 'A festmény felvétele sikerült',
            icon: 'success'
          })
        } else {
          Swal.fire({
            title: 'A festmény felvétele sikertelen',
            icon: 'error'
          })
        }
        this.hideModal()
        this.paintingForm.reset()
        this.getPaintings()
      },
      error: (err) => {
        console.error(err)
        Swal.fire({
          title: 'A festmény felvétele sikertelen',
          icon: 'error'
        })
      }
    })
  }

  showModal() {
    this.isModalVisible = true
  }

  hideModal() {
    this.isModalVisible = false
  }
}
