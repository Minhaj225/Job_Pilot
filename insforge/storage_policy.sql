ALTER TABLE storage.objects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can upload their own resumes" 
ON storage.objects FOR INSERT 
TO authenticated 
WITH CHECK (bucket = 'resumes' AND split_part(key, '/', 1) = auth.uid()::text);

CREATE POLICY "Users can update their own resumes" 
ON storage.objects FOR UPDATE 
TO authenticated 
USING (bucket = 'resumes' AND split_part(key, '/', 1) = auth.uid()::text);

CREATE POLICY "Users can read their own resumes" 
ON storage.objects FOR SELECT 
TO authenticated 
USING (bucket = 'resumes' AND split_part(key, '/', 1) = auth.uid()::text);

CREATE POLICY "Users can delete their own resumes" 
ON storage.objects FOR DELETE 
TO authenticated 
USING (bucket = 'resumes' AND split_part(key, '/', 1) = auth.uid()::text);
