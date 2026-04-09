import { Component } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from "@angular/router";
import { Navbar } from "../navbar/navbar";


@Component({
  selector: 'app-home',
  imports: [RouterOutlet, Navbar, RouterLinkWithHref],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
