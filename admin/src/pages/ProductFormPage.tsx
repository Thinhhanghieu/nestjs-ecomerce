import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { productsApi, type Product, type CreateProductDto } from '../api/products';
import { categoriesApi, type Category } from '../api/categories';
import { PageHeader } from '../components/layout/PageHeader';
import { toast } from 'react-toastify';

interface VariantForm {
  id?: string;
  sku: string;
  attributes: Record<string, string>;
  price: string;
  stock: string;
  imageUrl?: string;
}

const EMPTY_VARIANT: VariantForm = { sku: '', attributes: {}, price: '', stock: '' };

export const ProductFormPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);

  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [basePrice, setBasePrice] = useState('');
  const [salePrice, setSalePrice] = useState('');
  const [status, setStatus] = useState<CreateProductDto['status']>('DRAFT');
  const [isFeatured, setIsFeatured] = useState(false);
  const [variants, setVariants] = useState<VariantForm[]>([{ ...EMPTY_VARIANT }]);

  useEffect(() => {
    const load = async () => {
      try {
        const cats = await categoriesApi.getCategories();
        setCategories(cats);
      } catch (e) { console.error(e); }

      if (isEditing && id) {
        try {
          const product = await productsApi.getProductById(id);
          setName(product.name);
          setSlug(product.slug);
          setDescription(product.description || '');
          setCategoryId(product.category.id);
          setBasePrice(product.basePrice.toString());
          setSalePrice(product.salePrice?.toString() || '');
          setStatus(product.status as CreateProductDto['status']);
          setIsFeatured(product.isFeatured);
          if (product.variants?.length) {
            setVariants(product.variants.map((v) => ({
              id: v.id,
              sku: v.sku,
              attributes: v.attributes as Record<string, string>,
              price: v.price.toString(),
              stock: v.inventory?.quantity?.toString() || '0',
              imageUrl: v.imageUrl,
            })));
          }
        } catch (e) {
          console.error('Failed to load product', e);
          toast.error('Failed to load product');
        }
      }
    };
    load();
  }, [id, isEditing]);

  const handleSlugAuto = () => {
    setSlug(name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''));
  };

  const addVariant = () => setVariants((prev) => [...prev, { ...EMPTY_VARIANT }]);

  const removeVariant = (idx: number) => setVariants((prev) => prev.filter((_, i) => i !== idx));

  const updateVariant = (idx: number, field: keyof VariantForm, value: string) => {
    setVariants((prev) => prev.map((v, i) => i === idx ? { ...v, [field]: value } : v));
  };

  const updateVariantAttr = (idx: number, key: string, value: string) => {
    setVariants((prev) => prev.map((v, i) => {
      if (i !== idx) return v;
      return { ...v, attributes: { ...v.attributes, [key]: value } };
    }));
  };

  const handleSubmit = async () => {
    if (!name || !slug || !categoryId || !basePrice) {
      toast.error('Please fill in all required fields');
      return;
    }

    setSaving(true);
    try {
      const payload: CreateProductDto = {
        name,
        slug,
        description,
        categoryId,
        basePrice: parseFloat(basePrice),
        salePrice: salePrice ? parseFloat(salePrice) : undefined,
        status,
        isFeatured,
        variants: variants
          .filter((v) => v.sku && v.price)
          .map((v) => ({
            sku: v.sku,
            attributes: v.attributes,
            price: parseFloat(v.price),
            stock: parseInt(v.stock) || 0,
            imageUrl: v.imageUrl,
          })),
      };

      if (isEditing && id) {
        await productsApi.updateProduct(id, payload);
        toast.success('Product updated successfully');
      } else {
        await productsApi.createProduct(payload);
        toast.success('Product created successfully');
      }
      navigate('/products');
    } catch (err) {
      console.error('Failed to save product', err);
      toast.error('Failed to save product');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!isEditing || !id) return;
    if (!confirm('Are you sure you want to delete this product?')) return;
    try {
      await productsApi.deleteProduct(id);
      toast.success('Product deleted');
      navigate('/products');
    } catch (err) {
      toast.error('Failed to delete product');
    }
  };

  return (
    <div>
      <PageHeader
        title={isEditing ? 'Edit Product' : 'Create Product'}
        subtitle={isEditing ? `Editing "${name}"` : 'Add a new product to your catalog.'}
        actions={
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <Button variant="secondary" onClick={() => navigate('/products')}>Cancel</Button>
            {isEditing && (
              <Button variant="danger" onClick={handleDelete}>Delete</Button>
            )}
            <Button variant="primary" loading={saving} onClick={handleSubmit}>
              {isEditing ? 'Save Changes' : 'Create Product'}
            </Button>
          </div>
        }
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '1.5rem' }}>
        {/* Left - Main Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <Card>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--color-outline-variant)' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, margin: 0 }}>
                Basic Information
              </h3>
            </div>
            <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <Input
                label="Product Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onBlur={handleSlugAuto}
                placeholder="e.g. Sculptural Oak Chair"
              />
              <div style={{ marginBottom: '1rem' }}>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-end' }}>
                  <div style={{ flex: 1 }}>
                    <Input
                      label="Slug *"
                      value={slug}
                      onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-'))}
                      placeholder="sculptural-oak-chair"
                    />
                  </div>
                  <Button variant="secondary" size="sm" onClick={handleSlugAuto}>Auto</Button>
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--color-on-surface-variant)', marginTop: '0.25rem' }}>
                  URL: /products/{slug || 'your-slug'}
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-on-surface-variant)' }}>
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your product..."
                  style={{
                    padding: '0.875rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--color-surface-container-low)',
                    border: '1px solid transparent',
                    outline: 'none',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.875rem',
                    color: 'var(--color-on-surface)',
                    minHeight: '120px',
                    resize: 'vertical',
                    transition: 'var(--transition-buttery)',
                  }}
                />
              </div>
            </div>
          </Card>

          {/* Variants */}
          <Card>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--color-outline-variant)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, margin: 0 }}>
                Product Variants
              </h3>
              <Button variant="secondary" size="sm" onClick={addVariant}>+ Add Variant</Button>
            </div>
            <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {variants.map((variant, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '1.25rem',
                    borderRadius: 'var(--radius-lg)',
                    background: 'var(--color-surface-container-low)',
                    border: '1px solid var(--color-outline-variant)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-on-surface-variant)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      Variant {idx + 1}
                    </span>
                    {variants.length > 1 && (
                      <button
                        onClick={() => removeVariant(idx)}
                        style={{
                          border: 'none', background: 'transparent', cursor: 'pointer',
                          color: '#ba1a1a', fontSize: '0.8rem', fontWeight: 600,
                          fontFamily: 'var(--font-body)',
                        }}
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                    <Input
                      label="SKU *"
                      value={variant.sku}
                      onChange={(e) => updateVariant(idx, 'sku', e.target.value)}
                      placeholder="CHAIR-OAK-001"
                    />
                    <Input
                      label="Price *"
                      value={variant.price}
                      onChange={(e) => updateVariant(idx, 'price', e.target.value)}
                      placeholder="0"
                      type="number"
                    />
                    <Input
                      label="Stock"
                      value={variant.stock}
                      onChange={(e) => updateVariant(idx, 'stock', e.target.value)}
                      placeholder="0"
                      type="number"
                    />
                    <Input
                      label="Image URL"
                      value={variant.imageUrl || ''}
                      onChange={(e) => updateVariant(idx, 'imageUrl', e.target.value)}
                      placeholder="https://..."
                    />
                  </div>
                  <div style={{ marginTop: '0.75rem' }}>
                    <div style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--color-on-surface-variant)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      Attributes
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      {['Color', 'Size', 'Material'].map((attr) => (
                        <div key={attr} style={{ flex: 1 }}>
                          <Input
                            label={attr}
                            value={(variant.attributes[attr.toLowerCase()] || '')}
                            onChange={(e) => updateVariantAttr(idx, attr.toLowerCase(), e.target.value)}
                            placeholder={attr}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right - Organization & Status */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <Card>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--color-outline-variant)' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, margin: 0 }}>
                Organization
              </h3>
            </div>
            <div style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
                <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-on-surface-variant)' }}>
                  Category *
                </label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  style={{
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--color-surface-container-low)',
                    border: '1px solid transparent',
                    outline: 'none',
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.875rem',
                    color: 'var(--color-on-surface)',
                    cursor: 'pointer',
                    appearance: 'none',
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2357423e' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 1rem center',
                    paddingRight: '2.5rem',
                  }}
                >
                  <option value="">Select category...</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.parentId ? `  — ${cat.name}` : cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
                <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-on-surface-variant)' }}>
                  Status
                </label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {(['DRAFT', 'ACTIVE', 'INACTIVE'] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => setStatus(s)}
                      style={{
                        flex: 1,
                        padding: '0.5rem',
                        borderRadius: 'var(--radius-full)',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        fontFamily: 'var(--font-body)',
                        background: status === s ? 'var(--color-primary-container)' : 'var(--color-surface-container)',
                        color: status === s ? 'var(--color-on-primary-container)' : 'var(--color-on-surface-variant)',
                        transition: 'var(--transition-buttery)',
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <button
                  onClick={() => setIsFeatured(!isFeatured)}
                  style={{
                    width: '44px',
                    height: '24px',
                    borderRadius: 'var(--radius-full)',
                    border: 'none',
                    cursor: 'pointer',
                    background: isFeatured ? 'var(--color-primary-container)' : 'var(--color-surface-container)',
                    position: 'relative',
                    transition: 'var(--transition-buttery)',
                    flexShrink: 0,
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      top: '2px',
                      left: isFeatured ? '22px' : '2px',
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      background: isFeatured ? 'var(--color-primary)' : 'var(--color-on-surface-variant)',
                      transition: 'var(--transition-buttery)',
                    }}
                  />
                </button>
                <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>Featured Product</span>
              </div>
            </div>
          </Card>

          <Card>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--color-outline-variant)' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, margin: 0 }}>
                Pricing
              </h3>
            </div>
            <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <Input
                label="Base Price (VND) *"
                value={basePrice}
                onChange={(e) => setBasePrice(e.target.value)}
                placeholder="0"
                type="number"
              />
              <Input
                label="Sale Price (VND)"
                value={salePrice}
                onChange={(e) => setSalePrice(e.target.value)}
                placeholder="Leave empty if no sale"
                type="number"
              />
              {salePrice && basePrice && parseFloat(salePrice) < parseFloat(basePrice) && (
                <div style={{
                  padding: '0.5rem 0.75rem',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(0, 107, 84, 0.08)',
                  color: 'var(--color-tertiary)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                }}>
                  {Math.round((1 - parseFloat(salePrice) / parseFloat(basePrice)) * 100)}% discount applied
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
