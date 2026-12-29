package com.kh.books.book.model.dto;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class BookListDto {
    private String title;
    private String author;
    private String publisher;
    private String isbn13;
    private String publishDate;
    private String cover;
    private String link;
}