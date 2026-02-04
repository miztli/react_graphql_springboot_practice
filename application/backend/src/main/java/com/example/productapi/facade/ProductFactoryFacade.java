package com.example.productapi.facade;

import com.example.productapi.dto.graphl.ProductFactoryInput;
import com.example.productapi.entity.ProductFactory;
import com.example.productapi.service.ProductFactoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Component
@RequiredArgsConstructor
public class ProductFactoryFacade {

    private final ProductFactoryService productFactoryService;

    public ProductFactory createFactory(ProductFactoryInput input) {
        ProductFactory factory = new ProductFactory(null, input.getName(), new ArrayList<>());
        return productFactoryService.createFactory(factory);
    }

    public Optional<ProductFactory> getFactoryById(Long id) {
        return productFactoryService.getFactoryById(id);
    }

    public List<ProductFactory> getAllFactories() {
        return productFactoryService.getAllFactories();
    }

    public boolean deleteFactory(Long id) {
        productFactoryService.deleteFactory(id);
        return true;
    }
}
