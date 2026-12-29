package com.kh.books.book.model.dto;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class Yes24DetailResponseDto {
    private BookResponseDto<BookDetailDto> data;
}