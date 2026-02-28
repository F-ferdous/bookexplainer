import UploadForm from '@/components/UploadForm'
import React from 'react'

const page = () => {
    return (
        <main className='wrapper container'>
            <div className='mx-auto mx-w-180 space-y-10'>
                <section className='flex flex-col gap-5'>
                    <h1 className='page-title-xl'>Add a New book</h1>
                    <p className='sub-title-lg'>Fill in the details below to add a new book to your collection.</p>

                </section>
                <UploadForm />
            </div>
        </main>
    )
}

export default page