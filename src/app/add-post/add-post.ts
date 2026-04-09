import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Blog } from '../blog';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-post',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './add-post.html',
  styleUrl: './add-post.css',
})
export class AddPost {
  title = '';
  author = '';
  description = '';
  editId: number | null = null;

  constructor(
    private blog: Blog,
    private router: Router,
    private route: ActivatedRoute
  ) {} 
  //dependancy injection mate aapde constructor use kari 

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.editId = Number(id);

      const post = this.blog.getPostById(this.editId);

      if (post) {
        this.title = post.title;
        this.author = post.author;
        this.description = post.description;
      }
    }
  }

  savePost() {
    const postData = {
      id: this.editId ?? Date.now(),
      title: this.title,
      author: this.author,
      description: this.description
    };

    if (this.editId !== null) {
      this.blog.editPostById(this.editId, postData); 
      //Add Che k Edit e check karva mate aa condition check karavi chi aapde

    } else {
      this.blog.addpost(postData);
    }

    this.router.navigate(['/postdetail']);
  }
}