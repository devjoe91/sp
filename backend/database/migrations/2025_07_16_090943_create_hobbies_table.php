<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateHobbiesTable extends Migration
{
    public function up()

{

    Schema::create('hobbies', function (Blueprint $table) {

        $table->id();

        $table->string('name'); // e.g., "Hiking", "Gaming"

        $table->timestamps(); // Adds created_at/updated_at

    });

}
    public function down()
    {
        Schema::dropIfExists('hobbies');
    }
}

