package com.example.productapi.config;

import com.example.productapi.entity.Product;
import com.example.productapi.entity.ProductFactory;
import com.example.productapi.repository.ProductRepository;
import com.example.productapi.repository.ProductFactoryRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.ArrayList;

@Configuration
public class DataLoader {

    @Bean
    CommandLineRunner initDatabase(ProductRepository productRepository,
                                    ProductFactoryRepository factoryRepository) {
        return args -> {
            // Create factories
            ProductFactory nikeFactory = factoryRepository.save(new ProductFactory(null, "Nike Factory", new ArrayList<>()));
            ProductFactory adidasFactory = factoryRepository.save(new ProductFactory(null, "Adidas Factory", new ArrayList<>()));
            ProductFactory pumaFactory = factoryRepository.save(new ProductFactory(null, "Puma Factory", new ArrayList<>()));
            ProductFactory newBalanceFactory = factoryRepository.save(new ProductFactory(null, "New Balance Factory", new ArrayList<>()));
            ProductFactory converseFactory = factoryRepository.save(new ProductFactory(null, "Converse Factory", new ArrayList<>()));
            ProductFactory vansFactory = factoryRepository.save(new ProductFactory(null, "Vans Factory", new ArrayList<>()));
            ProductFactory reebokFactory = factoryRepository.save(new ProductFactory(null, "Reebok Factory", new ArrayList<>()));
            ProductFactory asicsFactory = factoryRepository.save(new ProductFactory(null, "Asics Factory", new ArrayList<>()));
            ProductFactory sauconyFactory = factoryRepository.save(new ProductFactory(null, "Saucony Factory", new ArrayList<>()));
            ProductFactory underArmourFactory = factoryRepository.save(new ProductFactory(null, "Under Armour Factory", new ArrayList<>()));

            // Create products with factory associations
            productRepository.save(new Product(null, "Nike Air Max 90", 129.99f, nikeFactory));
            productRepository.save(new Product(null, "Adidas Ultraboost 22", 189.99f, adidasFactory));
            productRepository.save(new Product(null, "Puma RS-X", 99.99f, pumaFactory));
            productRepository.save(new Product(null, "New Balance 574", 84.99f, newBalanceFactory));
            productRepository.save(new Product(null, "Converse Chuck Taylor", 59.99f, converseFactory));
            productRepository.save(new Product(null, "Vans Old Skool", 69.99f, vansFactory));
            productRepository.save(new Product(null, "Reebok Classic Leather", 74.99f, reebokFactory));
            productRepository.save(new Product(null, "Asics Gel-Kayano 29", 159.99f, asicsFactory));
            productRepository.save(new Product(null, "Saucony Jazz Original", 64.99f, sauconyFactory));
            productRepository.save(new Product(null, "Under Armour HOVR Phantom", 139.99f, underArmourFactory));
        };
    }
}
