import React from 'react';
import { Box, Container } from '@mui/material';
import { info } from '../../assets/info/Info';

const focus = { '&:focus-visible': { outline: '3px solid currentColor', outlineOffset: '3px' } };

function ProductCard({ product, featured }) {
  const { name, tagline, description, tags, image, cta, status } = product;
  const external = cta.link.startsWith('http');

  return (
    <Box
      component={'article'}
      display={'flex'}
      flexDirection={{ xs: 'column', md: featured ? 'row' : 'column' }}
      gridColumn={featured ? '1 / -1' : 'auto'}
      overflow={'hidden'}
      borderRadius={'1rem'}
      sx={{
        background: 'rgba(127, 127, 127, 0.12)',
        border: '1px solid rgba(127, 127, 127, 0.35)',
        backdropFilter: 'blur(8px)',
      }}
    >
      <Box
        component={'img'}
        src={image}
        alt={`${name} preview`}
        width={{ xs: '100%', md: featured ? '55%' : '100%' }}
        sx={{ aspectRatio: '16/10', objectFit: 'cover', alignSelf: 'center', display: 'block' }}
      />
      <Box display={'flex'} flexDirection={'column'} gap={'0.75rem'} p={'1.25rem'} flex={1} fontSize={'1rem'}>
        {status && <Box component={'span'} fontWeight={700} fontSize={'0.85rem'}>{status}</Box>}
        <Box component={'h2'} fontSize={featured ? '1.75rem' : '1.35rem'}>{name}</Box>
        <Box component={'p'} fontWeight={700}>{tagline}</Box>
        <Box component={'p'} lineHeight={1.6}>{description}</Box>
        <Box display={'flex'} flexWrap={'wrap'} gap={'0.5rem'}>
          {tags.map((tag) => (
            <Box
              component={'span'}
              key={tag}
              px={'0.6rem'}
              py={'0.2rem'}
              borderRadius={'1rem'}
              fontSize={'0.8rem'}
              sx={{ background: 'rgba(127, 127, 127, 0.2)' }}
            >
              {tag}
            </Box>
          ))}
        </Box>
        <Box
          component={'a'}
          href={cta.link}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          mt={'auto'}
          alignSelf={'flex-start'}
          px={'20px'}
          py={'8px'}
          border={'2px solid currentColor'}
          borderRadius={'25px'}
          sx={{ color: 'inherit', ...focus }}
        >
          {cta.label}
        </Box>
      </Box>
    </Box>
  );
}

export default function Products() {
  return (
    <Container maxWidth="lg" component={'main'} sx={{ py: { xs: 2, md: 4 } }}>
      <Box component={'h1'} textAlign={'center'} fontSize={'2rem'} mb={'1.5rem'}>
        Products
      </Box>
      <Box
        display={'grid'}
        gridTemplateColumns={{ xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))', md: 'repeat(3, minmax(0, 1fr))' }}
        gap={'1.5rem'}
      >
        {info.products.map((product, index) => (
          <ProductCard key={product.name} product={product} featured={index === 0} />
        ))}
      </Box>
    </Container>
  );
}
