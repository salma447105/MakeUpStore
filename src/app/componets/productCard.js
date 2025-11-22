"use client"
import * as React from 'react';
import AspectRatio from '@mui/joy/AspectRatio';
import Button from '@mui/joy/Button';
import Card from '@mui/joy/Card';
import CardContent from '@mui/joy/CardContent';
import IconButton from '@mui/joy/IconButton';
import Typography from '@mui/joy/Typography';
import BookmarkAdd from '@mui/icons-material/BookmarkAddOutlined';
import Image from 'next/image';
import Link from 'next/link';

export default function ProductCard({product}) {
  
  const imageUrl = product?.image_link || ".../public/file.svg";
  const productPrice = product?.price || "Price";
  const productName = product?.name || "Unnamed Product";

  return (
    // <Link href={`/products/${product.id}`} onClick={clickFun}>
      <Card sx={{ width: 320 }}>
        <div>
          <Typography level="title-lg">{productName}</Typography>
          <Typography level="body-sm">April 24 to May 02, 2021</Typography>
          <IconButton
            aria-label="bookmark Bahamas Islands"
            variant="plain"
            color="neutral"
            size="sm"
            sx={{ position: 'absolute', top: '0.875rem', right: '0.5rem' }}
          >
            <BookmarkAdd />
          </IconButton>
        </div>
        <AspectRatio minHeight="120px" maxHeight="200px">
          <Image
            src={imageUrl}
          //   srcSet="https://images.unsplash.com/photo-1527549993586-dff825b37782?auto=format&fit=crop&w=286&dpr=2 2x"
            width={300}
            height={300}
          loading="lazy"
            alt=""
          />
        </AspectRatio>
        <CardContent orientation="horizontal">
          <div>
            <Typography level="body-xs">Total price:</Typography>
            <Typography sx={{ fontSize: 'lg', fontWeight: 'lg' }}>{productPrice}</Typography>
          </div>
          <Button
            variant="solid"
            size="md"
            color="primary"
            aria-label="Explore Bahamas Islands"
            sx={{ ml: 'auto', alignSelf: 'center', fontWeight: 600 }}
          >
            Show
          </Button>
        </CardContent>
      </Card>
      // </Link>
  );
}
