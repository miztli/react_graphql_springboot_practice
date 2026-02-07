package com.example.productapi.dto.graphl;

import lombok.Data;

@Data
public class ProductInput {
  private String name;
  private Float price;
  private Long factoryId;
}
