import { Component, inject, signal } from '@angular/core';
import { Post, PostService } from '../post-service';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-posts',
  styleUrl: './posts.css',
  templateUrl: './posts.html',
})
export class Posts {
  postService = inject(PostService);

  posts = signal<Post[]>([]);
  postQueryResultById = signal<Post | null>(null);
  postQueryResultByUserId = signal<Post[]>([]);

  message = signal<string>('');
  isSuccess = signal<boolean>(false);

  postQueryId = '';
  postQueryUserId = '';

  loadPosts() {
    this.postService.getPosts().subscribe({
      next: data => {
        this.posts.set(data);
        this.isSuccess.set(true);
        this.message.set('Posts loaded successfully');
      },
      error: err => {
        this.isSuccess.set(false);
        this.message.set(`Error loading posts: ${err.message}`);
      }
    });
  }

  loadPostsByUserId(userId: string) {
    this.postService.getPostsByUserId(Number(userId)).subscribe({
      next: data => {
        this.postQueryResultByUserId.set(data);
        this.isSuccess.set(true);
        this.message.set('Posts by user loaded successfully');
      },
      error: err => {
        this.isSuccess.set(false);
        this.message.set(`Error loading posts by user: ${err.message}`);
      }
    });
  }

  loadPostById(postId: string) {
    this.postService.getPostById(Number(postId)).subscribe({
      next: data => {
        this.postQueryResultById.set(data);
        this.isSuccess.set(true);
        this.message.set('Post loaded successfully');
      },
      error: err => {
        this.isSuccess.set(false);
        this.message.set(`Error loading post: ${err.message}`);
      }
    });
  }

  addPost() {
    const newPost: Omit<Post, 'id'> = {
      title: 'New Post',
      body: 'This is a new post',
      userId: 1
    }
    this.postService.addPost(newPost).subscribe({
      next: data => {
        console.log('Post added successfully', data);
        this.isSuccess.set(true);
        this.message.set('Post added successfully');

        this.posts.update(posts => [...posts, data]);
      },
      error: err => {
        this.isSuccess.set(false);
        this.message.set(`Error adding post: ${err.message}`);
      }
    });
  }

  updatePost(post: Post) {
    const updatedPost = {
      ...post,
      body: "Post has been updated"
    }

    this.postService.updatePost(post.id,updatedPost).subscribe({
      next: data => {
        console.log('Post updated successfully', data);
        this.isSuccess.set(true);
        this.message.set('Post updated successfully');

        this.posts.update(posts => posts.map(
          p => p.id === post.id ? updatedPost : p
        ));
      },
      error: err => {
        this.isSuccess.set(false);
        this.message.set(`Error updating post: ${err.message}`);
      }
    });
  }

  updatePostTitle(post: Post) {
    const changes = {
      title: "Title has been updated"
    }

    this.postService.patchPost(post.id, changes).subscribe({
      next: data => {
        console.log('Post title updated successfully', data);
        this.isSuccess.set(true);
        this.message.set('Post title updated successfully');

        this.posts.update(posts => posts.map(
          p => p.id === post.id ? { ...p, ...changes} : p
        ));
      },
      error: err => {
        this.isSuccess.set(false);
        this.message.set(`Error updating post title: ${err.message}`);
      }
    });
  }

  deletePost(postId: number) {
    this.postService.deletePost(postId).subscribe({
      next: () => {
        console.log('Post deleted successfully');
        this.isSuccess.set(true);
        this.message.set('Post deleted successfully');

        this.posts.update(posts => posts.filter(p => p.id !== postId));
      },
      error: err => {
        this.isSuccess.set(false);
        this.message.set(`Error deleting post: ${err.message}`);
      }
    });
  }
}
