'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Upload, Image as ImageIcon, X } from 'lucide-react';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { voiceOptions, voiceCategories, MAX_FILE_SIZE, ACCEPTED_PDF_TYPES, MAX_IMAGE_SIZE, ACCEPTED_IMAGE_TYPES } from '@/lib/constants';
import LoadingOverlay from './LoadingOverlay';

const formSchema = z.object({
    pdfFile: z.any().refine((file) => file instanceof File, 'PDF file is required'),
    coverImage: z.any().optional(),
    title: z.string().min(1, 'Title is required'),
    author: z.string().min(1, 'Author name is required'),
    voiceId: z.string().min(1, 'Please select a voice'),
});

type FormValues = z.infer<typeof formSchema>;

const UploadForm = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [pdfFileName, setPdfFileName] = useState<string | null>(null);
    const [coverImageName, setCoverImageName] = useState<string | null>(null);

    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            title: '',
            author: '',
            voiceId: 'rachel',
        },
    });

    const onSubmit = (data: FormValues) => {
        setIsSubmitting(true);
        console.log('Form data:', data);
        // Simulate processing
        setTimeout(() => {
            setIsSubmitting(false);
        }, 3000);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: 'pdfFile' | 'coverImage') => {
        const file = e.target.files?.[0];
        if (file) {
            form.setValue(field, file);
            if (field === 'pdfFile') setPdfFileName(file.name);
            else setCoverImageName(file.name);
        }
    };

    const removeFile = (field: 'pdfFile' | 'coverImage') => {
        form.setValue(field, undefined);
        if (field === 'pdfFile') setPdfFileName(null);
        else setCoverImageName(null);
    };

    return (
        <div className="new-book-wrapper">
            {isSubmitting && <LoadingOverlay />}

            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    {/* PDF File Upload */}
                    <FormField
                        control={form.control}
                        name="pdfFile"
                        render={() => (
                            <FormItem>
                                <FormLabel className="form-label">Book PDF File</FormLabel>
                                <FormControl>
                                    <div className={cn(
                                        "upload-dropzone",
                                        pdfFileName && "upload-dropzone-uploaded"
                                    )}>
                                        <input
                                            type="file"
                                            accept=".pdf"
                                            className="hidden"
                                            id="pdf-upload"
                                            onChange={(e) => handleFileChange(e, 'pdfFile')}
                                        />
                                        <label htmlFor="pdf-upload" className="w-full h-full flex flex-col items-center justify-center cursor-pointer p-7">
                                            {pdfFileName ? (
                                                <div className="flex items-center gap-2">
                                                    <span className="upload-dropzone-text truncate max-w-[200px]">{pdfFileName}</span>
                                                    <button
                                                        type="button"
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            removeFile('pdfFile');
                                                        }}
                                                        className="upload-dropzone-remove"
                                                    >
                                                        <X size={18} />
                                                    </button>
                                                </div>
                                            ) : (
                                                <>
                                                    <Upload className="upload-dropzone-icon" />
                                                    <p className="upload-dropzone-text">Click to upload PDF</p>
                                                    <p className="upload-dropzone-hint">PDF file (max 50MB)</p>
                                                </>
                                            )}
                                        </label>
                                    </div>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {/* Cover Image Upload */}
                    <FormField
                        control={form.control}
                        name="coverImage"
                        render={() => (
                            <FormItem>
                                <FormLabel className="form-label">Cover Image (Optional)</FormLabel>
                                <FormControl>
                                    <div className={cn(
                                        "upload-dropzone",
                                        coverImageName && "upload-dropzone-uploaded"
                                    )}>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            className="hidden"
                                            id="cover-upload"
                                            onChange={(e) => handleFileChange(e, 'coverImage')}
                                        />
                                        <label htmlFor="cover-upload" className="w-full h-full flex flex-col items-center justify-center cursor-pointer p-7">
                                            {coverImageName ? (
                                                <div className="flex items-center gap-2">
                                                    <span className="upload-dropzone-text truncate max-w-[200px]">{coverImageName}</span>
                                                    <button
                                                        type="button"
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            removeFile('coverImage');
                                                        }}
                                                        className="upload-dropzone-remove"
                                                    >
                                                        <X size={18} />
                                                    </button>
                                                </div>
                                            ) : (
                                                <>
                                                    <ImageIcon className="upload-dropzone-icon" />
                                                    <p className="upload-dropzone-text">Click to upload cover image</p>
                                                    <p className="upload-dropzone-hint">Leave empty to auto-generate from PDF</p>
                                                </>
                                            )}
                                        </label>
                                    </div>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {/* Title Input */}
                    <FormField
                        control={form.control}
                        name="title"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="form-label">Title</FormLabel>
                                <FormControl>
                                    <Input
                                        {...field}
                                        className="form-input"
                                        placeholder="ex: Rich Dad Poor Dad"
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {/* Author Input */}
                    <FormField
                        control={form.control}
                        name="author"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="form-label">Author Name</FormLabel>
                                <FormControl>
                                    <Input
                                        {...field}
                                        className="form-input"
                                        placeholder="ex: Robert Kiyosaki"
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {/* Voice Selector */}
                    <div className="space-y-4">
                        <Label className="form-label">Choose Assistant Voice</Label>

                        {(Object.keys(voiceCategories) as Array<keyof typeof voiceCategories>).map((category) => (
                            <div key={category} className="space-y-3">
                                <p className="text-sm font-medium text-[#3d485e] capitalize">{category} Voices</p>
                                <FormField
                                    control={form.control}
                                    name="voiceId"
                                    render={({ field }) => (
                                        <RadioGroup
                                            onValueChange={field.onChange}
                                            defaultValue={field.value}
                                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
                                        >
                                            {voiceCategories[category].map((voiceKey) => {
                                                const voice = voiceOptions[voiceKey as keyof typeof voiceOptions];
                                                return (
                                                    <FormItem key={voiceKey} className="space-y-0">
                                                        <FormControl>
                                                            <div className="relative">
                                                                <RadioGroupItem
                                                                    value={voiceKey}
                                                                    id={voiceKey}
                                                                    className="sr-only"
                                                                />
                                                                <Label
                                                                    htmlFor={voiceKey}
                                                                    className={cn(
                                                                        "voice-selector-option block",
                                                                        field.value === voiceKey ? "voice-selector-option-selected" : "voice-selector-option-default"
                                                                    )}
                                                                >
                                                                    <div className="flex items-center gap-3">
                                                                        <div className={cn(
                                                                            "w-4 h-4 rounded-full border border-[#663820] flex items-center justify-center",
                                                                            field.value === voiceKey && "bg-[#f8f4e9]"
                                                                        )}>
                                                                            {field.value === voiceKey && <div className="w-2 h-2 rounded-full bg-[#663820]" />}
                                                                        </div>
                                                                        <div>
                                                                            <p className="font-bold text-[#212a3b]">{voice.name}</p>
                                                                            <p className="text-xs text-[#3d485e] leading-snug">{voice.description}</p>
                                                                        </div>
                                                                    </div>
                                                                </Label>
                                                            </div>
                                                        </FormControl>
                                                    </FormItem>
                                                );
                                            })}
                                        </RadioGroup>
                                    )}
                                />
                            </div>
                        ))}
                    </div>

                    <Button type="submit" className="form-btn">
                        Begin Synthesis
                    </Button>
                </form>
            </Form>
        </div>
    );
};

export default UploadForm;