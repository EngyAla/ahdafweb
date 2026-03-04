import React, { useEffect, useState } from 'react';
import styles from './Cards.module.css';
import { AiFillStar, AiOutlineShopping } from "react-icons/ai";
import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";
import { getProducts } from '../../api/productService';

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';

const Cards = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [swiperRef, setSwiperRef] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getProducts();
                setProducts(data);
            } catch (error) {
                console.log("Failed to load products", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <div className={styles.loading}>جاري التحميل...</div>;

    return (
        <div className={styles.slider_container}>
            <div className={styles.navigation_container}>
                <button 
                    onClick={() => swiperRef?.slidePrev()} 
                    className={`${styles.nav_btn} ${styles.prev_btn}`}
                    aria-label="Previous slide"
                >
                    <IoIosArrowForward />
                </button>
                <button 
                    onClick={() => swiperRef?.slideNext()} 
                    className={`${styles.nav_btn} ${styles.next_btn}`}
                    aria-label="Next slide"
                >
                    <IoIosArrowBack />
                </button>
            </div>

            <Swiper
                onSwiper={setSwiperRef} 
                spaceBetween={20}
                slidesPerView={3}
                pagination={{ clickable: true }}
                dir="rtl"
                breakpoints={{
                    320: { slidesPerView: 1 },
                    768: { slidesPerView: 2 },
                    1024: { slidesPerView: 3 },
                }}
            >
                {products.map((p) => (
                    <SwiperSlide key={p.id}>
                        <div className={styles.card}>
                            <div className={styles.image_container}>
                                <img src={p.main_image === null ? "https://wooden.ahdafweb.com/public/images/products/product_main_1772332484.jpg" : p.main_image} alt={p.name} />
                            </div>
                            
                            <div className={styles.rate}>
                                <AiFillStar color='#D2C31D' fontSize={20} />
                                <p>4.8</p>
                            </div>

                            <div className={styles.productName}>
                                <p>{p.name}</p>
                            </div>

                            <div className={styles.card_bottom}>
                                <div className={styles.price_container}>
                                    <div className={p.has_discount ? styles.old_price : styles.main_price}>
                                        <p>{p.original_price} <span>ريال</span></p>
                                    </div>
                                    {p.has_discount && (
                                        <div className={styles.discounted_price}>
                                            <p>{p.price} <span>ريال</span></p>
                                        </div>
                                    )}
                                </div>
                                <div className={styles.cart}>
                                    <AiOutlineShopping color='#8E741D' fontSize={22} />
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default Cards;