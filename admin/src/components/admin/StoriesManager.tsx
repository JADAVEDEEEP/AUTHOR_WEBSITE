import { useEffect, useState } from 'react';
import { stories } from '../../utils/api';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Switch } from '../ui/switch';
import { toast } from 'sonner@2.0.3';
import { Pencil, Trash2, Plus, FileText, Lock, Unlock } from 'lucide-react';
import { Badge } from '../ui/badge';

interface Story {
  id: string;
  title: string;
  hook: string;
  content: string;
  tags: string[];
  visibility: 'public' | 'premium';
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export function StoriesManager() {
  const [storiesList, setStoriesList] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingStory, setEditingStory] = useState<Story | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    hook: '',
    content: '',
    tags: '',
    visibility: 'public' as 'public' | 'premium',
    published: true,
  });

  useEffect(() => {
    fetchStories();
  }, []);

  const fetchStories = async () => {
    try {
      const response = await stories.getAll();
      setStoriesList(response.stories || []);
    } catch (error) {
      console.error('Failed to fetch stories:', error);
      toast.error('Failed to load stories');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const storyData = {
        title: formData.title,
        hook: formData.hook,
        content: formData.content,
        tags: formData.tags.split(',').map((t) => t.trim()).filter(Boolean),
        visibility: formData.visibility,
        published: formData.published,
      };

      if (editingStory) {
        await stories.update(editingStory.id, storyData);
        toast.success('Story updated successfully');
      } else {
        await stories.create(storyData);
        toast.success('Story created successfully');
      }

      setDialogOpen(false);
      resetForm();
      fetchStories();
    } catch (error: any) {
      console.error('Failed to save story:', error);
      toast.error(error.message || 'Failed to save story');
    }
  };

  const handleEdit = (story: Story) => {
    setEditingStory(story);
    setFormData({
      title: story.title,
      hook: story.hook,
      content: story.content,
      tags: story.tags?.join(', ') || '',
      visibility: story.visibility || 'public',
      published: story.published !== false,
    });
    setDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this story?')) return;

    try {
      await stories.delete(id);
      toast.success('Story deleted successfully');
      fetchStories();
    } catch (error: any) {
      console.error('Failed to delete story:', error);
      toast.error(error.message || 'Failed to delete story');
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      hook: '',
      content: '',
      tags: '',
      visibility: 'public',
      published: true,
    });
    setEditingStory(null);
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
          <p className="mt-4">Loading stories...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Stories Management</h1>
          <p className="text-muted-foreground mt-2">Manage your blog posts and stories</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={handleDialogClose}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Story
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingStory ? 'Edit Story' : 'Create New Story'}</DialogTitle>
              <DialogDescription>
                {editingStory ? 'Update the story details below' : 'Write a new story or blog post for your readers'}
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
                <Label htmlFor="hook">Hook / Excerpt</Label>
                <Textarea
                  id="hook"
                  value={formData.hook}
                  onChange={(e) => setFormData({ ...formData, hook: e.target.value })}
                  rows={2}
                  placeholder="A compelling opening line to draw readers in..."
                />
              </div>

              <div>
                <Label htmlFor="content">Content *</Label>
                <Textarea
                  id="content"
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  rows={12}
                  required
                  placeholder="Write your story here..."
                />
              </div>

              <div>
                <Label htmlFor="tags">Tags (comma-separated)</Label>
                <Input
                  id="tags"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                  placeholder="inspiration, writing, creativity"
                />
              </div>

              <div>
                <Label htmlFor="visibility">Visibility</Label>
                <Select
                  value={formData.visibility}
                  onValueChange={(value: 'public' | 'premium') =>
                    setFormData({ ...formData, visibility: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="public">Public (Everyone)</SelectItem>
                    <SelectItem value="premium">Premium (Members Only)</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground mt-1">
                  Premium stories require active membership to read
                </p>
              </div>

              <div className="flex items-center space-x-2">
                <Switch
                  id="published"
                  checked={formData.published}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, published: checked })
                  }
                />
                <Label htmlFor="published">Published</Label>
              </div>

              <div className="flex gap-2 pt-4">
                <Button type="submit" className="flex-1">
                  {editingStory ? 'Update Story' : 'Create Story'}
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

      {storiesList.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <FileText className="h-12 w-12 text-muted-foreground mb-4" />
            <h3>No stories yet</h3>
            <p className="text-muted-foreground text-center mt-2">
              Start writing your first story
            </p>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>All Stories ({storiesList.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Hook</TableHead>
                  <TableHead>Visibility</TableHead>
                  <TableHead>Tags</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {storiesList.map((story) => (
                  <TableRow key={story.id}>
                    <TableCell>{story.title}</TableCell>
                    <TableCell className="max-w-xs truncate">{story.hook}</TableCell>
                    <TableCell>
                      <Badge variant={story.visibility === 'premium' ? 'default' : 'secondary'}>
                        {story.visibility === 'premium' ? (
                          <>
                            <Lock className="mr-1 h-3 w-3" />
                            Premium
                          </>
                        ) : (
                          <>
                            <Unlock className="mr-1 h-3 w-3" />
                            Public
                          </>
                        )}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1 flex-wrap">
                        {story.tags?.slice(0, 2).map((tag, idx) => (
                          <Badge key={idx} variant="outline">
                            {tag}
                          </Badge>
                        ))}
                        {story.tags?.length > 2 && (
                          <Badge variant="outline">+{story.tags.length - 2}</Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={story.published ? 'default' : 'secondary'}>
                        {story.published ? 'Published' : 'Draft'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-2 justify-end">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEdit(story)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(story.id)}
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