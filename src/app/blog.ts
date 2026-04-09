import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})

// Service aapde data store karva mate banavi 
export class Blog {
// Static post je display thase load karsu tyare 
  posts = [
    {
      id: 1,
      title: 'Angular Routing Basics',
      author: 'Dhruvi',
      description: 'Learn how Angular routing works with dynamic URLs and SPA navigation.'
    },
    {
      id: 2,
      title: 'Why Components Matter',
      author: 'Dhruvi',
      description: 'Components help split UI into reusable parts and improve maintainability.'
    },
    {
      id: 3,
      title: 'Understanding Services',
      author: 'Dhruvi',
      description: 'Services in Angular are used for sharing data and business logic across components.'
    },
    {
      id: 4,
      title: 'Forms in Angular',
      author: 'Dhruvi',
      description: 'Template-driven and reactive forms help manage user input efficiently.'
    }
  ];

  getpost() {
    return this.posts;
  }

  addpost(post: any) {
    this.posts.push(post);
  }

  getPostById(id: number) {
    return this.posts.find(post => post.id === id);
  }

  editPostById(id: number, updatedPost: any) {
    const index = this.posts.findIndex(post => post.id === id);
    if (index !== -1) {
      this.posts[index] = updatedPost;
    }
  }

  deletePostById(id: number) {
    this.posts = this.posts.filter(post => post.id !== id);
  }
}