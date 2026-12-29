package com.kh.books.book.model.dto;

import java.util.List;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class BookResponseDto<T> {
    private List<T> items;
    private int currentPage;
    private int totalCount;
}
