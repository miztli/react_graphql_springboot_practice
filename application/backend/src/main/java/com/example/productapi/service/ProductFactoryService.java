package com.example.productapi.service;

import com.example.productapi.entity.ProductFactory;
import com.example.productapi.repository.ProductFactoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ProductFactoryService {

    private final ProductFactoryRepository productFactoryRepository;

    public ProductFactory createFactory(ProductFactory factory) {
        return productFactoryRepository.save(factory);
    }

    public Optional<ProductFactory> getFactoryById(Long id) {
        return productFactoryRepository.findById(id);
    }

    public List<ProductFactory> getAllFactories() {
        return productFactoryRepository.findAll();
    }

    public void deleteFactory(Long id) {
        productFactoryRepository.deleteById(id);
    }
}
