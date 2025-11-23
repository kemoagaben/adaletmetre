import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";
import { toast } from "sonner";
import { Scale, Upload, Loader2 } from "lucide-react";
import { Link } from "wouter";
import { getLoginUrl } from "@/const";

export default function Submit() {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const [, setLocation] = useLocation();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<string>("");
  const [files, setFiles] = useState<Array<{ data: string; filename: string; mimeType: string }>>([]);
  const [uploading, setUploading] = useState(false);

  const createMutation = trpc.submissions.create.useMutation({
    onSuccess: (data) => {
      toast.success("Değerlendirme başarıyla oluşturuldu!");
      setLocation(`/evaluation/${data.submissionId}`);
    },
    onError: (error) => {
      toast.error("Bir hata oluştu: " + error.message);
    },
  });

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    if (!selectedFiles) return;

    setUploading(true);
    const newFiles: Array<{ data: string; filename: string; mimeType: string }> = [];

    for (let i = 0; i < selectedFiles.length; i++) {
      const file = selectedFiles[i];
      if (!file) continue;

      // Convert to base64
      const reader = new FileReader();
      const base64Promise = new Promise<string>((resolve) => {
        reader.onload = () => {
          const base64 = reader.result as string;
          const base64Data = base64.split(',')[1] || '';
          resolve(base64Data);
        };
        reader.readAsDataURL(file);
      });

      const base64Data = await base64Promise;
      newFiles.push({
        data: base64Data,
        filename: file.name,
        mimeType: file.type,
      });
    }

    setFiles([...files, ...newFiles]);
    setUploading(false);
    toast.success(`${newFiles.length} dosya yüklendi`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim() || !description.trim() || !category) {
      toast.error("Lütfen tüm zorunlu alanları doldurun");
      return;
    }

    createMutation.mutate({
      title,
      description,
      category: category as any,
      files: files.length > 0 ? files : undefined,
    });
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Giriş Gerekli</CardTitle>
            <CardDescription>
              Değerlendirme oluşturmak için giriş yapmanız gerekmektedir.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full">
              <a href={getLoginUrl()}>Giriş Yap</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer">
              <Scale className="w-8 h-8 text-indigo-600" />
              <h1 className="text-2xl font-bold text-gray-900">Adaletmetre</h1>
            </div>
          </Link>
          <Link href="/submissions">
            <Button variant="ghost">Değerlendirmelerim</Button>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Yeni Değerlendirme</h2>
            <p className="text-gray-600">
              Değerlendirmek istediğiniz durumu detaylı olarak açıklayın. Destekleyici belgeler ekleyebilirsiniz.
            </p>
          </div>

          <Card>
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="title">Başlık *</Label>
                  <Input
                    id="title"
                    placeholder="Değerlendirmenize kısa bir başlık verin"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">Kategori *</Label>
                  <Select value={category} onValueChange={setCategory} required>
                    <SelectTrigger id="category">
                      <SelectValue placeholder="Bir kategori seçin" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="human_rights">İnsan Hakları</SelectItem>
                      <SelectItem value="animal_rights">Hayvan Hakları</SelectItem>
                      <SelectItem value="environmental">Çevre Adaleti</SelectItem>
                      <SelectItem value="economic">Ekonomik Adalet</SelectItem>
                      <SelectItem value="social">Sosyal Eşitlik</SelectItem>
                      <SelectItem value="other">Diğer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Açıklama *</Label>
                  <Textarea
                    id="description"
                    placeholder="Durumu detaylı olarak açıklayın. Ne oldu? Kimler etkilendi? Hangi haklar ihlal edildi veya korundu?"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={8}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="files">Destekleyici Belgeler (İsteğe Bağlı)</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-indigo-400 transition-colors">
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <Input
                      id="files"
                      type="file"
                      multiple
                      onChange={handleFileChange}
                      className="hidden"
                      accept="image/*,video/*,audio/*,.pdf,.doc,.docx,.txt"
                    />
                    <Label htmlFor="files" className="cursor-pointer">
                      <span className="text-indigo-600 font-medium">Dosya seçin</span>
                      <span className="text-gray-600"> veya sürükleyip bırakın</span>
                    </Label>
                    <p className="text-sm text-gray-500 mt-2">
                      Görsel, video, ses, belge (PDF, Word, TXT)
                    </p>
                  </div>

                  {files.length > 0 && (
                    <div className="mt-4 space-y-2">
                      <p className="text-sm font-medium text-gray-700">Yüklenen dosyalar:</p>
                      <ul className="space-y-1">
                        {files.map((file, index) => (
                          <li key={index} className="text-sm text-gray-600 flex items-center gap-2">
                            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                            {file.filename}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="flex gap-4 pt-4">
                  <Button
                    type="submit"
                    className="flex-1"
                    disabled={createMutation.isPending || uploading}
                  >
                    {createMutation.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Gönderiliyor...
                      </>
                    ) : (
                      "Değerlendirme Başlat"
                    )}
                  </Button>
                  <Link href="/">
                    <Button type="button" variant="outline">
                      İptal
                    </Button>
                  </Link>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
