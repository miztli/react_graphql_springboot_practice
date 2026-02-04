package com.example.productapi.repository;

import com.example.productapi.entity.ProductFactory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ProductFactoryRepository extends JpaRepository<ProductFactory, Long> {
}
