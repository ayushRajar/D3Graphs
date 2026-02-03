import { Component, ElementRef } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import * as d3 from 'd3'

import * as localData from '../assets/Data/barData.json';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Angular_chart';
  jsonData: any = (localData as any).default || localData;

  private svg: any;
  private margin = 50;
  private width = 1200 - this.margin * 2;
  private height = 400 - this.margin * 2;

  constructor(private el: ElementRef) {}
  
  

  ngOnInit() {
    console.log(this.jsonData[0].data)
    this.createSvg()
    this.drawBars(this.jsonData[0].data)
    
  }

  private createSvg(): void {
    d3.select(this.el.nativeElement).select('svg').remove();
    this.svg = d3.select(this.el.nativeElement)
      .append('svg')
      .attr('width', this.width + this.margin * 2)
      .attr('height', this.height + this.margin * 2)
      .append('g')
      .attr('transform', `translate(${this.margin}, ${this.margin})`);
  }

  private drawBars(data: any[]): void {
    // X axis
    
    const x = d3.scaleBand()
      .range([0, this.width])
      .domain(data.map(d => d['Category Name']))
      .padding(0.2);
    this.svg.append('g')
      .attr('transform', `translate(0, ${this.height})`)
      .call(d3.axisBottom(x))
      

    // Y axis
    const y = d3.scaleLinear()
      .domain([0, d3.max(data, d => d.Value)!])
      .range([this.height, 0]);
    this.svg.append('g')
      .call(d3.axisLeft(y));

    // Bars
    this.svg.selectAll('bars')
      .data(data)
      .enter()
      .append('rect')
      .attr('x', (d: any) => x(d['Category Name'])!)
      .attr('y', (d: any) => y(d.Value))
      .attr('width', x.bandwidth())
      .attr('height', (d: any) => this.height - y(d.Value))
      .attr('fill', '#3b478bff');
  }
}

