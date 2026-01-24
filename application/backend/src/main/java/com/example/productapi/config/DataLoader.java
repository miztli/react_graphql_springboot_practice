package com.example.productapi.config;

import com.example.productapi.entity.Product;
import com.example.productapi.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataLoader {

    @Bean
    CommandLineRunner initDatabase(ProductRepository repository) {
        return args -> {
            repository.save(new Product(null, "Nike Air Max 90", 129.99f));
            repository.save(new Product(null, "Adidas Ultraboost 22", 189.99f));
            repository.save(new Product(null, "Puma RS-X", 99.99f));
            repository.save(new Product(null, "New Balance 574", 84.99f));
            repository.save(new Product(null, "Converse Chuck Taylor", 59.99f));
            repository.save(new Product(null, "Vans Old Skool", 69.99f));
            repository.save(new Product(null, "Reebok Classic Leather", 74.99f));
            repository.save(new Product(null, "Asics Gel-Kayano 29", 159.99f));
            repository.save(new Product(null, "Saucony Jazz Original", 64.99f));
            repository.save(new Product(null, "Under Armour HOVR Phantom", 139.99f));
        };
    }
}
