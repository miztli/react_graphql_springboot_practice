package com.example.productapi.controller;

import com.example.productapi.entity.ProductFactory;
import com.example.productapi.service.ProductFactoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/factories")
@CrossOrigin(origins = "http://localhost:3000")
@RequiredArgsConstructor
public class ProductFactoryController {

    private final ProductFactoryService productFactoryService;

    @PostMapping
    public ResponseEntity<ProductFactory> createFactory(@RequestBody ProductFactory factory) {
        ProductFactory createdFactory = productFactoryService.createFactory(factory);
        return new ResponseEntity<>(createdFactory, HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProductFactory> getFactoryById(@PathVariable Long id) {
        return productFactoryService.getFactoryById(id)
                .map(factory -> new ResponseEntity<>(factory, HttpStatus.OK))
                .orElse(new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    @GetMapping
    public ResponseEntity<List<ProductFactory>> getAllFactories() {
        List<ProductFactory> factories = productFactoryService.getAllFactories();
        return new ResponseEntity<>(factories, HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteFactory(@PathVariable Long id) {
        productFactoryService.deleteFactory(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
