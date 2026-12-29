package com.kh.books.book.model.dto;

import java.util.List;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class BookResponseDto {
     private List<BookItemDto> items;
    private int currentPage;
    private int pageSize;
    private int totalCount;
	// private String title;
    // private List<String> authors;
    // private String publisher;
    // private String isbn;
    // private String contents;
    // private String thumbnail;
    // private String datetime;
    // private String url;
    
    // public void setDatetime(String datetime) {
    // 	if(datetime == null || datetime.isBlank()) {
    // 		this.datetime = "";
    // 		return;
    // 	}
    // 	this.datetime = OffsetDateTime.parse(datetime)
    // 								  .format(DateTimeFormatter.ofPattern("yyyy.MM.dd"));
    // }
}
