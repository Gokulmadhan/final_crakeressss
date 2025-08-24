import React, { useEffect, useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const SummerSaleBanner = () => {
  const controls = useAnimation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const navigate = useNavigate();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [controls, isInView]);

  return (
    <section className="px-10 py-10 bg-white lg:py-10 overflow-hidden">
      <div className="grid lg:grid-cols-2 items-center justify-items-center py-16 gap-5" ref={ref}>
        {/* Text Content */}
        <div className="order-1 w-full lg:w-auto flex flex-col justify-center items-center lg:items-start">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={controls}
            variants={{
              visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.2 } }
            }}
            className="text-4xl font-bold md:text-7xl text-orange-600"
          >
            80% OFF
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={controls}
            variants={{
              visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.4 } }
            }}
            className="text-4xl font-bold md:text-7xl"
          >
            NEW YEAR SALE
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={controls}
            variants={{
              visible: { opacity: 1, transition: { duration: 0.6, delay: 0.6 } }
            }}
            className="mt-2 text-sm md:text-lg"
          >
            For limited time only!
          </motion.p>
        </div>

        {/* Shop Now Button */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={controls}
          variants={{
            visible: {
              opacity: 1,
              x: 0,
              transition: {
                type: 'spring',
                stiffness: 60,
                delay: 0.3
              }
            }
          }}
          className="order-2 flex justify-center items-center"
        >
          <motion.button
            onClick={() => navigate('/all')}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={controls}
            variants={{
              visible: {
                opacity: 1,
                scale: 1,
                transition: {
                  type: 'spring',
                  stiffness: 300,
                  damping: 10,
                  delay: 0.8
                }
              }
            }}
            whileHover={{
              scale: 1.05,
              boxShadow: '0 10px 25px -5px rgba(221, 36, 118, 0.5)'
            }}
            whileTap={{ scale: 0.95 }}
            className="relative text-lg md:text-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 px-10 rounded-full overflow-hidden group"
          >
            <span className="relative z-10 flex items-center">
              Shop Now
              <motion.span
                initial={{ x: -10, opacity: 0 }}
                animate={{
                  x: 0,
                  opacity: 1,
                  transition: {
                    delay: 1.2,
                    type: 'spring',
                    stiffness: 500
                  }
                }}
                whileHover={{ x: 5 }}
                className="ml-3 text-xl"
              >
                →
              </motion.span>
            </span>

            {/* Shine effect */}
            <motion.span
              className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              initial={{ x: '-100%' }}
              whileHover={{ x: '0%' }}
              transition={{ duration: 0.4 }}
            />

            {/* Pulse effect */}
            <motion.span
              className="absolute inset-0 rounded-full border-2 border-white opacity-0 group-hover:opacity-100"
              initial={{ scale: 0.8 }}
              whileHover={{
                scale: 1.1,
                transition: {
                  duration: 1.5,
                  repeat: Infinity,
                  repeatType: 'reverse'
                }
              }}
            />

            {/* Particles */}
            <motion.span
              className="absolute inset-0 opacity-0 group-hover:opacity-100"
              initial={{ rotate: 0 }}
              whileHover={{
                rotate: 180,
                transition: { duration: 8, repeat: Infinity, ease: 'linear' }
              }}
            >
              {[...Array(6)].map((_, i) => (
                <motion.span
                  key={i}
                  className="absolute block w-2 h-2 bg-white rounded-full"
                  style={{
                    top: '20%',
                    left: '20%',
                    transformOrigin: `${i % 2 ? '100px' : '-100px'} ${i % 3 ? '100px' : '-100px'}`
                  }}
                  animate={{
                    y: [0, 10, 0],
                    opacity: [0.8, 0.4, 0.8],
                    transition: {
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.2
                    }
                  }}
                />
              ))}
            </motion.span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default SummerSaleBanner;
