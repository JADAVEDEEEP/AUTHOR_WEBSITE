import { useRef, useState } from 'react';
import { supabase } from '../../contexts/AuthContext';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';

const MAX_BYTES = 5 * 1024 * 1024;
const TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

type Props = {
  id: string;
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder: string;
};

export function ImageUrlField({ id, label, value, onChange, folder }: Props) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function upload(file: File) {
    setError('');
    if (!TYPES.includes(file.type)) return setError('Use a JPG, PNG, WebP or GIF image.');
    if (file.size > MAX_BYTES) return setError('Image must be 5 MB or smaller.');
    setBusy(true);
    try {
      const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
      const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error: upErr } = await supabase.storage.from('author').upload(path, file, {
        contentType: file.type,
        cacheControl: '31536000',
      });
      if (upErr) throw upErr;
      onChange(supabase.storage.from('author').getPublicUrl(path).data.publicUrl);
    } catch (e: any) {
      setError(e?.message || 'Upload failed.');
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  }

  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <div className="flex gap-2 items-center">
        {value && <img src={value} alt="" className="h-12 w-9 object-cover rounded border" />}
        <Input id={id} type="url" value={value} placeholder="Upload an image or paste a link" onChange={(e) => onChange(e.target.value)} />
        <input ref={fileRef} type="file" accept={TYPES.join(',')} className="hidden" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
        <Button type="button" variant="outline" disabled={busy} onClick={() => fileRef.current?.click()}>
          {busy ? 'Uploading…' : 'Upload'}
        </Button>
        {value && <Button type="button" variant="ghost" onClick={() => onChange('')}>Clear</Button>}
      </div>
      {error && <p className="text-xs text-red-600 mt-1" role="alert">{error}</p>}
    </div>
  );
}
