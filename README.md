# Library loans manager

I have had a habit of reserving lots of books from the library. Sometimes they arrive to my home library five at a time, and since I really want to read all of them, I run into a problem: How in the world can I read everything before the return date?
I would need a little manager to tell me how many pages per day I need to read each book to be done by the return date.

I found some apps like this in Google Play Store, but they had too many functionalities for my needs, plus millions of ads: when I updated one book, I had to watch one minute of ads as a price.

So I made my own. It's a very simple reading tracker with a small CMS database. I built this as a web app using **TypeScript, React, Next.js** and **Tailwind CSS**.
I wanted to make it with a tech stack I was already familiar with, since my need was very dire.

But, even though the tech stack was familiar, I learned new things about CDN caching for fast page loads, self-rearming timers, and React Hook Form validation.

This was a fun and useful project and I will definitely be using this every day.
Next steps could be that I turn this into an actual app with eg. Dart & Flutter and make an account system so that others could use it, as it's solely for my own use currently.

The book display is organized by how many pages per day you need to read, and you can see where you are in the bigger picture (eg. page 123 / 554). You can update any data on the book, add as many books as you want and when you want to delete a book, there's a confirmation modal just to be sure.

<img width="222" height="388" alt="library loan manager" src="https://github.com/user-attachments/assets/6c98fed7-13a2-4631-a979-91929dbdf527" />
<img width="222" height="388" alt="update book" src="https://github.com/user-attachments/assets/eff298a9-6519-415f-87c3-526b19f1132a" />
<img width="222" height="388" alt="delete book" src="https://github.com/user-attachments/assets/b148cff7-65c3-46dc-b4b8-9f1683563354" />
<img width="222" height="388" alt="add book" src="https://github.com/user-attachments/assets/634ea66c-b20f-48ff-8402-f0eb7db03873" />
