"use client"

import { useCallback, useState } from "react"
import { useDropzone } from "react-dropzone"
import { Upload, X } from "lucide-react"
import Image from "next/image"

interface ImageUploadProps {
    value: string
    onChange: (value: string) => void
    onRemove: () => void
    onFileChange?: (file: File) => void
}

export default function ImageUpload({
    value,
    onChange,
    onRemove,
    onFileChange
}: ImageUploadProps) {
    const [loading, setLoading] = useState(false)

    const onDrop = useCallback(async (acceptedFiles: File[]) => {
        const file = acceptedFiles[0]
        if (!file) return

        setLoading(true)

        if (onFileChange) {
            onFileChange(file)
        }

        const reader = new FileReader()
        reader.onload = (e) => {
            if (e.target?.result) {
                onChange(e.target.result as string)
                setLoading(false)
            }
        }
        reader.readAsDataURL(file)
    }, [onChange, onFileChange])

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'image/*': ['.png', '.jpg', '.jpeg', '.webp']
        },
        maxFiles: 1
    })

    return (
        <div>
            <div className="mb-4 flex items-center gap-4">
                {value && (
                    <div className="relative h-[200px] w-[200px] overflow-hidden rounded-md">
                        <div className="absolute right-2 top-2 z-10">
                            <button
                                type="button"
                                onClick={onRemove}
                                className="rounded-full bg-red-500 p-1 text-white shadow-sm hover:bg-red-600"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>
                        <Image
                            fill
                            className="object-cover"
                            alt="Image"
                            src={value}
                        />
                    </div>
                )}
            </div>
            {!value && (
                <div
                    {...getRootProps()}
                    className={`
            flex h-64 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed
            ${isDragActive ? "border-primary bg-primary/10" : "border-gray-300 bg-gray-50 hover:bg-gray-100"}
          `}
                >
                    <input {...getInputProps()} />
                    <div className="flex flex-col items-center justify-center pb-6 pt-5">
                        <Upload className="mb-4 h-8 w-8 text-gray-500" />
                        <p className="mb-2 text-sm text-gray-500">
                            <span className="font-semibold">Click to upload</span> or drag and drop
                        </p>
                        <p className="text-xs text-gray-500">SVG, PNG, JPG or GIF (MAX. 800x400px)</p>
                    </div>
                </div>
            )}
        </div>
    )
}
