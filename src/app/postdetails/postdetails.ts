import { Component } from '@angular/core';
import { Navbar } from "../navbar/navbar";
import { Router, RouterLink } from "@angular/router";
import { Blog } from '../blog';

@Component({
  selector: 'app-postdetails',
  imports: [Navbar, RouterLink],
  templateUrl: './postdetails.html',
  styleUrl: './postdetails.css',
})
export class Postdetails {

  posts: any[] = [];

  constructor(private blog: Blog, private router: Router) { }

  ngOnInit() {
    this.posts = this.blog.getpost();
  }

  deletePostById(id: number) {
    this.blog.deletePostById(id);
    this.posts = this.blog.getpost();
  }

  editPost(post: any) {
    this.router.navigate(['/edit-post', post.id]);
  }
}

