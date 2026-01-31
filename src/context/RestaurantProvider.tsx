'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { restaurants as initialRestaurantsData, Restaurant } from '@/lib/data';

interface RestaurantContextType {
  restaurants: Restaurant[];
  addRestaurant: (restaurantData: { name: string, owner: string }) => void;
}

const RestaurantContext = createContext<RestaurantContextType | undefined>(undefined);

export function RestaurantProvider({ children }: { children: ReactNode }) {
  const [restaurants, setRestaurants] = useState<Restaurant[]>(initialRestaurantsData);

  const addRestaurant = (restaurantData: { name: string, owner: string }) => {
    const newRestaurant: Restaurant = {
      id: String(restaurants.length + 1),
      name: restaurantData.name,
      owner: restaurantData.owner,
      joinDate: new Date().toISOString().split('T')[0],
      status: 'Pending',
      cuisine: 'Uncategorized',
      rating: 0,
      deliveryTime: '30-40 min',
      promotion: null,
      imageUrl: `/images/restaurant-${(restaurants.length % 6) + 1}.jpg`,
      imageHint: 'new restaurant'
    };
    setRestaurants(prev => [...prev, newRestaurant]);
  };
  
  const value = { restaurants, addRestaurant };

  return (
    <RestaurantContext.Provider value={value}>
      {children}
    </RestaurantContext.Provider>
  );
}

export function useRestaurants() {
  const context = useContext(RestaurantContext);
  if (context === undefined) {
    throw new Error('useRestaurants must be used within a RestaurantProvider');
  }
  return context;
}
