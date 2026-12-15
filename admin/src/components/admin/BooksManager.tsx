import { useEffect, useState } from 'react';
import { books } from '../../utils/api';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { toast } from 'sonner@2.0.3';
import { Pencil, Trash2, Plus, BookOpen } from 'lucide-react';
import { Badge } from '../ui/badge';
import { ImageUrlField } from './ImageUrlField';

const statusLabels = {'draft':'Private draft','work-in-progress':'Work in progress','upcoming':'Upcoming','pre-release':'Pre-release','published':'Published','archived':'Archived'};
const extraFields = ['backCover','spineImage','fullWrap','artistCredit','publisher','isbn','language','excerpt','goodreadsUrl'] as const;
const emptyExtras = {status:'draft',featured:false,backCover:'',spineImage:'',fullWrap:'',artistCredit:'',publisher:'',isbn:'',language:'',excerpt:'',goodreadsUrl:''};
interface Book {
  status?: string; featured?: boolean; backCover?: string; spineImage?: string; fullWrap?: string; artistCredit?: string; publisher?: string; isbn?: string; language?: string; excerpt?: string; goodreadsUrl?: string;
  id: string;
  title: string;
  tagline: string;
  description: string;
  coverImage: string;
  categories: string[];
  buyLinks: { platform: string; url: string }[];
  releaseDate: string;
  createdAt: string;
  updatedAt: string;
}

export function BooksManager() {
  const [booksList, setBooksList] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    tagline: '',
    description: '',
    coverImage: '',
    categories: '',
    buyLinks: [] as {platform:string;url:string}[],
    ...emptyExtras,
    releaseDate: '',
  });

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await books.getAll();
      setBooksList(response.books || []);
    } catch (error) {
      console.error('Failed to fetch books:', error);
      toast.error('Failed to load books');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const bookData = {
        title: formData.title,
        tagline: formData.tagline,
        description: formData.description,
        coverImage: formData.coverImage,
        categories: formData.categories.split(',').map((c) => c.trim()).filter(Boolean),
        buyLinks: formData.buyLinks.filter(x=>x.platform.trim() || x.url.trim()),
        status: formData.status, featured:formData.featured,
        ...Object.fromEntries(extraFields.map(k=>[k,formData[k]])),
        releaseDate: formData.releaseDate,
      };

      if (editingBook) {
        await books.update(editingBook.id, bookData);
        toast.success('Book updated successfully');
      } else {
        await books.create(bookData);
        toast.success('Book created successfully');
      }

      setDialogOpen(false);
      resetForm();
      fetchBooks();
    } catch (error: any) {
      console.error('Failed to save book:', error);
      toast.error(error.message || 'Failed to save book');
    }
  };

  const handleEdit = (book: Book) => {
    setEditingBook(book);
    setFormData({
      title: book.title,
      tagline: book.tagline,
      description: book.description,
      coverImage: book.coverImage,
      categories: book.categories?.join(', ') || '',
      buyLinks: book.buyLinks || [],
      ...emptyExtras, status:book.status || "draft", featured:book.featured===true,
      ...Object.fromEntries(extraFields.map(k=>[k,book[k] || ""])),
      releaseDate: book.releaseDate,
    });
    setDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this book?')) return;

    try {
      await books.delete(id);
      toast.success('Book deleted successfully');
      fetchBooks();
    } catch (error: any) {
      console.error('Failed to delete book:', error);
      toast.error(error.message || 'Failed to delete book');
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      tagline: '',
      description: '',
      coverImage: '',
      categories: '',
      buyLinks: [] as {platform:string;url:string}[],
    ...emptyExtras,
      releaseDate: '',
    });
    setEditingBook(null);
  };

  const handleDialogClose = (open: boolean) => {
    if (!open) {
      resetForm();
    }
    setDialogOpen(open);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-4">Loading books...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Books Management</h1>
          <p className="text-muted-foreground mt-2">Manage your published books</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={handleDialogClose}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Book
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingBook ? 'Edit Book' : 'Add New Book'}</DialogTitle>
              <DialogDescription>
                {editingBook ? 'Update book information below' : 'Fill in the details to add a new book to your library'}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="title">Title *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>

              <div>
                <Label htmlFor="tagline">Tagline</Label>
                <Input
                  id="tagline"
                  value={formData.tagline}
                  onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={4}
                />
              </div>

              <ImageUrlField id="coverImage" label="Front cover" folder="covers" value={formData.coverImage} onChange={(url) => setFormData({ ...formData, coverImage: url })} />

              <div>
                <Label htmlFor="categories">Categories (comma-separated)</Label>
                <Input
                  id="categories"
                  value={formData.categories}
                  onChange={(e) => setFormData({ ...formData, categories: e.target.value })}
                  placeholder="Fiction, Fantasy, Adventure"
                />
              </div>

              <div>
                <Label htmlFor="status">Publication status</Label>
                <select id="status" className="w-full border rounded p-2" value={formData.status} onChange={e=>setFormData({...formData,status:e.target.value})}>{Object.entries(statusLabels).map(([v,l])=><option key={v} value={v}>{l}</option>)}</select>
                <p className="text-xs">Private drafts and archived books never appear on the public website.</p>
                <label className="flex gap-2 items-center"><input type="checkbox" checked={formData.featured} onChange={e=>setFormData({...formData,featured:e.target.checked})}/> Feature on homepage</label>
              </div>
              {extraFields.map(k=>['backCover','spineImage','fullWrap'].includes(k)?<ImageUrlField key={k} id={k} folder="covers" label={({backCover:'Back cover',spineImage:'Spine image',fullWrap:'Full-wrap artwork'} as Record<string,string>)[k]} value={formData[k]} onChange={url=>setFormData({...formData,[k]:url})}/>:<div key={k}><Label htmlFor={k}>{({backCover:'Back cover URL',spineImage:'Spine image URL',fullWrap:'Full-wrap artwork URL',artistCredit:'Artist credit',publisher:'Publisher',isbn:'ISBN',language:'Language',excerpt:'Public excerpt',goodreadsUrl:'Goodreads book URL'})[k]}</Label>{k==='excerpt'?<Textarea id={k} rows={5} value={formData[k]} onChange={e=>setFormData({...formData,[k]:e.target.value})}/>:<Input id={k} type={['backCover','spineImage','fullWrap','goodreadsUrl'].includes(k)?'url':'text'} value={formData[k]} onChange={e=>setFormData({...formData,[k]:e.target.value})}/>}</div>)}
              <div>
                <Label>Booksellers / pre-order links</Label>
                {formData.buyLinks.map((r,i)=><div key={i} className="flex gap-2 mb-2"><Input aria-label="Retailer name" placeholder="Amazon, Notion Press, Flipkart..." value={r.platform} required onChange={e=>setFormData({...formData,buyLinks:formData.buyLinks.map((x,j)=>i===j?{...x,platform:e.target.value}:x)})}/><Input aria-label="Book URL" type="url" placeholder="https://..." required value={r.url} onChange={e=>setFormData({...formData,buyLinks:formData.buyLinks.map((x,j)=>i===j?{...x,url:e.target.value}:x)})}/><Button type="button" variant="outline" onClick={()=>setFormData({...formData,buyLinks:formData.buyLinks.filter((_,j)=>i!==j)})}>Remove</Button></div>)}
                <Button type="button" variant="outline" onClick={()=>setFormData({...formData,buyLinks:[...formData.buyLinks,{platform:'',url:''}]})}>Add retailer</Button>
              </div>

              <div>
                <Label htmlFor="releaseDate">Release Date</Label>
                <Input
                  id="releaseDate"
                  type="date"
                  value={formData.releaseDate}
                  onChange={(e) => setFormData({ ...formData, releaseDate: e.target.value })}
                />
              </div>

              <div className="flex gap-2 pt-4">
                <Button type="submit" className="flex-1">
                  {editingBook ? 'Update Book' : 'Create Book'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleDialogClose(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {booksList.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <BookOpen className="h-12 w-12 text-muted-foreground mb-4" />
            <h3>No books yet</h3>
            <p className="text-muted-foreground text-center mt-2">
              Get started by adding your first book
            </p>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>All Books ({booksList.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Tagline</TableHead>
                  <TableHead>Categories</TableHead>
                  <TableHead>Release Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {booksList.map((book) => (
                  <TableRow key={book.id}>
                    <TableCell>{book.title}</TableCell>
                    <TableCell>{statusLabels[(book.status || "draft") as keyof typeof statusLabels] || "Private draft"}</TableCell>
                    <TableCell className="max-w-xs truncate">{book.tagline}</TableCell>
                    <TableCell>
                      <div className="flex gap-1 flex-wrap">
                        {book.categories?.slice(0, 2).map((cat, idx) => (
                          <Badge key={idx} variant="secondary">
                            {cat}
                          </Badge>
                        ))}
                        {book.categories?.length > 2 && (
                          <Badge variant="outline">+{book.categories.length - 2}</Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>{book.releaseDate || 'N/A'}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-2 justify-end">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEdit(book)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(book.id)}
                        >
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}