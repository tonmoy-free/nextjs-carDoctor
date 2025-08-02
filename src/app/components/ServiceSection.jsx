import dbConnect, { collectionNamesObj } from '@/lib/dbConnect'
import Image from 'next/image'
import Link from 'next/link';
import React from 'react'
import { FaArrowRight } from "react-icons/fa6";

export default async function ServiceSection() {
    // const res = await fetch("/services.json")
    const serviceCollection = dbConnect(collectionNamesObj.servicesCollection);
    const data = await serviceCollection.find({}).toArray();

    return (
        <div className='grid grid-cols-12 container mx-auto'>
            {
                data.map((item) => {
                    return (
                        <div className='col-span-12 md:col-span-6 lg:col-span-4 p-4 h-full ' key={item._id}>
                            <figure className="w-full h-3/4 flex justify-center items-center">
                                <Image
                                    className="w-full h-full object-fit"
                                    src={item.img}
                                    width={314}
                                    height={208}
                                    alt={item.title} />
                            </figure>
                            <div className='flex justify-between items-center  mt-4'>
                                <div>
                                    <h2 className='font-bold text-xl'>{item.title}</h2>
                                    <p className='font-bold text-xl text-[#FF3811]'>Price : ${item.price}</p>
                                </div>
                                <Link
                                    href={`/services/${item._id}`}
                                    className="text-[#FF3811]">
                                    <FaArrowRight />
                                </Link >
                            </div>
                        </div>
                    )
                })
            }
        </div>
    )
}
