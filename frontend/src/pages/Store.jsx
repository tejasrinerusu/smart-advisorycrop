import { ShoppingBag, Plus, Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import { useState } from 'react';

export default function Store() {
    const { t } = useTranslation();
    const [cartCount, setCartCount] = useState(0);

    const products = [
        { id: 1, name: 'Premium Urea', price: '₹450', category: t('farm_store'), image: 'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?auto=format&fit=crop&w=400' },
        { id: 2, name: 'DAP Fertilizer', price: '₹1200', category: t('farm_store'), image: 'https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?auto=format&fit=crop&w=400' },
        { id: 3, name: 'Hybrid Rice Seeds', price: '₹800/kg', category: 'Seeds', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=400' },
        { id: 4, name: 'Organic Pest Control', price: '₹350', category: 'Pesticide', image: 'https://images.unsplash.com/photo-1585314062604-1a357de8b000?auto=format&fit=crop&w=400' },
        { id: 5, name: 'Potash 50kg', price: '₹950', category: 'Fertilizer', image: 'https://plus.unsplash.com/premium_photo-1661962692059-55d5a4319814?auto=format&fit=crop&w=400' },
        { id: 6, name: 'Wheat Seeds High Yield', price: '₹60/kg', category: 'Seeds', image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=400' },
    ];

    const addToCart = (name) => {
        setCartCount(prev => prev + 1);
        toast.success(`${name} ${t('added_to_cart')}`);
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">{t('farm_store')}</h1>
                    <p className="text-gray-500">{t('farm_store_desc')}</p>
                </div>
                <div className="bg-white p-2 rounded-lg border border-gray-200 shadow-sm flex items-center gap-2 px-4">
                    <ShoppingBag size={18} className="text-primary" />
                    <span className="font-bold text-gray-700">{cartCount} Items</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map(p => (
                    <div key={p.id} className="glass-card bg-white p-0 overflow-hidden group">
                        <div className="h-48 overflow-hidden bg-gray-100 flex items-center justify-center relative">
                            <img
                                src={p.image}
                                alt={p.name}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"></div>
                        </div>
                        <div className="p-6">
                            <span className="text-xs font-bold text-primary uppercase tracking-wider">{p.category}</span>
                            <h3 className="text-lg font-bold text-gray-800 mt-1">{p.name}</h3>
                            <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
                                <span className="text-xl font-bold text-gray-900">{p.price}</span>
                                <button
                                    onClick={() => addToCart(p.name)}
                                    className="p-2 bg-gray-900 text-white rounded-lg hover:bg-primary transition-colors active:scale-95"
                                >
                                    <Plus size={20} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
