import React from 'react'
import styles from './Title.module.css'

const Title = () => {
    return (
        <div>
            <h2 className={styles.main_title}>منتجات جاهزة للطلب</h2>
            <p className={styles.para}>يمكنك اختيار القطعة المناسبة وطلبها مباشرة بدون أي خطوات إضافية، مع ضمان جودة الخامة ودقة التنفيذ.</p>
        </div>
    )
}

export default Title;